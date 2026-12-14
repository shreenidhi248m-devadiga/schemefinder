import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { EDUCATION_LEVELS } from '../src/data/options.js'
import { VERIFIED_SCHEMES } from '../src/data/schemes.js'

const CATEGORY_MATCH_TAGS = {
  scholarships: ['Scholarship', 'Education', 'Scholarships'],
  skills: ['Skills & Jobs', 'Skill Development', 'Employment'],
  welfare: ['Financial Assistance', 'Women & Child Welfare', 'Women & Children', 'Financial Services'],
  agriculture: ['Agriculture'],
  healthcare: ['Healthcare'],
  entrepreneurship: ['Small Business', 'Entrepreneurship'],
}

const EDU_LABEL_BY_VALUE = Object.fromEntries(
  EDUCATION_LEVELS.map((item) => [item.value, item.label])
)

const COOKIE_NAME = 'sf_session'

function getStoragePaths() {
  const dataDir = path.resolve(process.cwd(), '.data')
  return {
    dataDir,
    dbPath: path.join(dataDir, 'db.json'),
    secretPath: path.join(dataDir, 'session.secret'),
  }
}

const DEMO_ACCOUNT = {
  email: 'demo@schemefinder.local',
  password: 'DemoUser@123',
  fullName: '',
  state: 'Maharashtra',
  educationLevel: 'undergraduate',
}

function ensureDataDir() {
  const { dataDir } = getStoragePaths()
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
}

function getSessionSecret() {
  ensureDataDir()
  const { secretPath } = getStoragePaths()
  if (fs.existsSync(secretPath)) {
    return fs.readFileSync(secretPath, 'utf8').trim()
  }
  const secret = crypto.randomBytes(32).toString('hex')
  fs.writeFileSync(secretPath, secret, 'utf8')
  return secret
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex')
  const derived = crypto.scryptSync(password, salt, 64).toString('hex')
  return `${salt}:${derived}`
}

function verifyPassword(password, storedHash) {
  const [salt, originalHex] = String(storedHash || '').split(':')
  if (!salt || !originalHex) return false
  const derived = crypto.scryptSync(password, salt, 64)
  const original = Buffer.from(originalHex, 'hex')
  if (derived.length !== original.length) return false
  return crypto.timingSafeEqual(derived, original)
}

function loadDb() {
  ensureDataDir()
  const { dbPath } = getStoragePaths()
  const baselineCatalogIds = VERIFIED_SCHEMES.map((s) => s.id)
  if (!fs.existsSync(dbPath)) {
    const demoUserId = crypto.randomUUID()
    const initial = {
      users: [
        {
          id: demoUserId,
          fullName: DEMO_ACCOUNT.fullName,
          email: DEMO_ACCOUNT.email,
          passwordHash: hashPassword(DEMO_ACCOUNT.password),
          createdAt: new Date().toISOString(),
        },
      ],
      workspaces: {
        [demoUserId]: {
          profile: {
            state: DEMO_ACCOUNT.state,
            district: 'Pune',
            educationLevel: DEMO_ACCOUNT.educationLevel,
            courseOrQualification: 'B.Tech',
            incomeRange: '2.5-4.5-lakh',
            additionalNotes: '',
          },
          savedIds: ['pm-usp-csss'],
          trackedApps: [],
          recentlyViewedIds: ['pm-usp-csss'],
          notifications: [],
          alertPreferences: {
            notifyOnNewScholarship: true,
          },
        },
      },
      feedback: [],
      ratings: {},
      customSchemes: [],
      knownCatalogIds: baselineCatalogIds,
    }
    fs.writeFileSync(dbPath, JSON.stringify(initial, null, 2), 'utf8')
    return initial
  }

  try {
    const parsed = JSON.parse(fs.readFileSync(dbPath, 'utf8'))
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      workspaces: parsed.workspaces && typeof parsed.workspaces === 'object' ? parsed.workspaces : {},
      feedback: Array.isArray(parsed.feedback) ? parsed.feedback : [],
      ratings: parsed.ratings && typeof parsed.ratings === 'object' ? parsed.ratings : {},
      customSchemes: Array.isArray(parsed.customSchemes) ? parsed.customSchemes : [],
      knownCatalogIds: Array.isArray(parsed.knownCatalogIds)
        ? parsed.knownCatalogIds
        : baselineCatalogIds,
      _needsCatalogInit: !Array.isArray(parsed.knownCatalogIds),
    }
  } catch {
    return {
      users: [],
      workspaces: {},
      feedback: [],
      ratings: {},
      customSchemes: [],
      knownCatalogIds: baselineCatalogIds,
      _needsCatalogInit: true,
    }
  }
}

function buildSchemeRatingSummary(schemeRatingsMap, currentUserId) {
  const values = Object.values(schemeRatingsMap || {}).filter(
    (val) => typeof val === 'number' && val >= 1 && val <= 5
  )
  const count = values.length
  const average = count > 0 ? Number((values.reduce((sum, v) => sum + v, 0) / count).toFixed(1)) : 0
  const userRating =
    currentUserId && typeof schemeRatingsMap?.[currentUserId] === 'number'
      ? schemeRatingsMap[currentUserId]
      : null
  return { average, count, userRating }
}

function buildAllRatingsSummary(db, currentUserId) {
  const summary = {}
  for (const [schemeId, map] of Object.entries(db.ratings || {})) {
    summary[schemeId] = buildSchemeRatingSummary(map, currentUserId)
  }
  return summary
}

function saveDb(db) {
  ensureDataDir()
  const { dbPath } = getStoragePaths()
  const { _needsCatalogInit, ...serializable } = db
  fs.writeFileSync(dbPath, JSON.stringify(serializable, null, 2), 'utf8')
}

function signSessionToken(userId, secret) {
  const payload = Buffer.from(
    JSON.stringify({ uid: userId, iat: Date.now() }),
    'utf8'
  ).toString('base64url')
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url')
  return `${payload}.${sig}`
}

function verifySessionToken(token, secret) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null
  const [payload, sig] = token.split('.')
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('base64url')
  const sigBuf = Buffer.from(sig)
  const expBuf = Buffer.from(expected)
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null
  }
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'))
    return data?.uid || null
  } catch {
    return null
  }
}

function parseCookies(req) {
  const header = req.headers?.cookie || ''
  const cookies = {}
  for (const part of header.split(';')) {
    const idx = part.indexOf('=')
    if (idx > 0) {
      const key = part.slice(0, idx).trim()
      const val = part.slice(idx + 1).trim()
      cookies[key] = decodeURIComponent(val)
    }
  }
  return cookies
}

function sendJson(res, statusCode, body, extraHeaders = {}) {
  res.statusCode = statusCode
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  for (const [k, v] of Object.entries(extraHeaders)) {
    res.setHeader(k, v)
  }
  res.end(JSON.stringify(body))
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk
      if (raw.length > 1_000_000) {
        reject(new Error('Request payload too large'))
      }
    })
    req.on('end', () => {
      if (!raw) return resolve({})
      try {
        resolve(JSON.parse(raw))
      } catch {
        reject(new Error('Invalid JSON request body'))
      }
    })
    req.on('error', reject)
  })
}

function ensureUserWorkspace(db, userId, defaults = {}) {
  if (!db.workspaces[userId]) {
    db.workspaces[userId] = {
      profile: {
        state: defaults.state || '',
        district: '',
        educationLevel: defaults.educationLevel || '',
        courseOrQualification: '',
        incomeRange: '',
        additionalNotes: '',
      },
      savedIds: [],
      trackedApps: [],
      recentlyViewedIds: [],
      notifications: [],
      alertPreferences: {
        notifyOnNewScholarship: true,
      },
    }
  }
  const ws = db.workspaces[userId]
  if (!Array.isArray(ws.notifications)) ws.notifications = []
  if (!ws.alertPreferences || typeof ws.alertPreferences !== 'object') {
    ws.alertPreferences = { notifyOnNewScholarship: true }
  }
  if (typeof ws.alertPreferences.notifyOnNewScholarship !== 'boolean') {
    ws.alertPreferences.notifyOnNewScholarship = true
  }
  return ws
}

function getAllSchemes(db) {
  const custom = Array.isArray(db.customSchemes) ? db.customSchemes : []
  return [...custom, ...VERIFIED_SCHEMES]
}

function doesSchemeMatchProfile(scheme, profile) {
  const userState = String(profile?.state || '').trim()
  const userEdu = String(profile?.educationLevel || '').trim()
  if (!userState || !userEdu) return false

  const schemeStates = Array.isArray(scheme.states) ? scheme.states : []
  const matchesState =
    schemeStates.includes('All India / Central Schemes') ||
    userState === 'All India / Central Schemes' ||
    schemeStates.includes(userState)

  const schemeEdus = Array.isArray(scheme.educationLevels) ? scheme.educationLevels : []
  const matchesEdu = schemeEdus.includes(userEdu)

  return matchesState && matchesEdu
}

function buildMatchReason(scheme, profile) {
  const eduLabel = EDU_LABEL_BY_VALUE[profile.educationLevel] || profile.educationLevel
  const isAllIndia =
    Array.isArray(scheme.states) && scheme.states.includes('All India / Central Schemes')
  const stateLabel = isAllIndia ? `${profile.state} (All India)` : profile.state
  return `Matches your profile: ${stateLabel} · ${eduLabel}`
}

function notifyMatchingUsersForScheme(db, scheme) {
  const notifiedUserIds = []
  const nowIso = new Date().toISOString()

  for (const user of db.users) {
    const ws = ensureUserWorkspace(db, user.id)
    if (ws.alertPreferences?.notifyOnNewScholarship === false) {
      continue
    }
    if (!doesSchemeMatchProfile(scheme, ws.profile)) {
      continue
    }
    const alreadyNotified = ws.notifications.some(
      (n) => n.schemeId === scheme.id && n.type === 'new-scholarship'
    )
    if (alreadyNotified) {
      continue
    }

    const matchReason = buildMatchReason(scheme, ws.profile)
    const isScholarship =
      String(scheme.category || '').toLowerCase().includes('scholarship') ||
      (Array.isArray(scheme.filterTags) && scheme.filterTags.includes('Scholarship'))

    ws.notifications.unshift({
      id: crypto.randomUUID(),
      type: 'new-scholarship',
      schemeId: scheme.id,
      schemeName: scheme.name,
      title: isScholarship ? 'New Scholarship Match' : 'New Scheme Match',
      message: `${scheme.name} was added${scheme.benefitHighlight ? ` (${scheme.benefitHighlight})` : ''}.`,
      matchReason,
      createdAt: nowIso,
      read: false,
    })
    ws.notifications = ws.notifications.slice(0, 50)
    notifiedUserIds.push(user.id)
  }

  return notifiedUserIds
}

function syncNewCatalogSchemes(db) {
  let dirty = Boolean(db._needsCatalogInit)
  if (db._needsCatalogInit) {
    delete db._needsCatalogInit
  }

  const knownSet = new Set(db.knownCatalogIds || [])
  for (const scheme of VERIFIED_SCHEMES) {
    if (!knownSet.has(scheme.id)) {
      notifyMatchingUsersForScheme(db, scheme)
      knownSet.add(scheme.id)
      dirty = true
    }
  }

  if (dirty) {
    db.knownCatalogIds = Array.from(knownSet)
    saveDb(db)
  }
}

function slugifySchemeId(name) {
  const base = String(name || 'scheme')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
  return `${base || 'scheme'}-${crypto.randomBytes(3).toString('hex')}`
}

function toPublicUser(user) {
  return {
    id: user.id,
    name: user.fullName,
    email: user.email,
  }
}

function attachApiMiddleware(server) {
  const secret = getSessionSecret()

  server.middlewares.use(async (req, res, next) => {
    const reqUrl = new URL(req.url || '/', 'http://localhost')
    if (!reqUrl.pathname.startsWith('/api/')) {
      return next()
    }

    const db = loadDb()
    const cookies = parseCookies(req)
    const sessionUserId = verifySessionToken(cookies[COOKIE_NAME], secret)
    const currentUser = sessionUserId
      ? db.users.find((u) => u.id === sessionUserId) || null
      : null

    try {
      // Auth: Current session
      if (reqUrl.pathname === '/api/auth/me' && req.method === 'GET') {
        if (!currentUser) {
          return sendJson(res, 200, { authenticated: false, user: null })
        }
        return sendJson(res, 200, { authenticated: true, user: toPublicUser(currentUser) })
      }

      // Auth: Signup
      if (reqUrl.pathname === '/api/auth/signup' && req.method === 'POST') {
        const body = await readJsonBody(req)
        const fullName = String(body.fullName || '').trim()
        const email = String(body.email || '').trim().toLowerCase()
        const password = String(body.password || '')

        if (!fullName || !email || password.length < 8) {
          return sendJson(res, 400, {
            message: 'Full name, valid email, and a password of at least 8 characters are required.',
          })
        }

        if (db.users.some((u) => u.email === email)) {
          return sendJson(res, 409, {
            message: 'An account with this email already exists. Please login instead.',
          })
        }

        const newUser = {
          id: crypto.randomUUID(),
          fullName,
          email,
          passwordHash: hashPassword(password),
          createdAt: new Date().toISOString(),
        }
        db.users.push(newUser)
        ensureUserWorkspace(db, newUser.id, {
          state: body.state || '',
          educationLevel: body.educationLevel || '',
        })
        saveDb(db)

        const token = signSessionToken(newUser.id, secret)
        return sendJson(
          res,
          201,
          { user: toPublicUser(newUser) },
          {
            'Set-Cookie': `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`,
          }
        )
      }

      // Auth: Login
      if (reqUrl.pathname === '/api/auth/login' && req.method === 'POST') {
        const body = await readJsonBody(req)
        const email = String(body.email || '').trim().toLowerCase()
        const password = String(body.password || '')

        const user = db.users.find((u) => u.email === email)
        if (!user || !verifyPassword(password, user.passwordHash)) {
          return sendJson(res, 401, {
            message: 'Invalid email or password. Please check your credentials and try again.',
          })
        }

        const token = signSessionToken(user.id, secret)
        return sendJson(
          res,
          200,
          { user: toPublicUser(user) },
          {
            'Set-Cookie': `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`,
          }
        )
      }

      // Auth: Logout
      if (reqUrl.pathname === '/api/auth/logout' && req.method === 'POST') {
        return sendJson(
          res,
          200,
          { ok: true },
          { 'Set-Cookie': `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0` }
        )
      }

      // Public catalog listing (includes static verified + newly added schemes)
      if (reqUrl.pathname === '/api/schemes' && req.method === 'GET') {
        syncNewCatalogSchemes(db)
        return sendJson(res, 200, { schemes: getAllSchemes(db) })
      }

      // Public Ratings Summary
      if (reqUrl.pathname === '/api/ratings' && req.method === 'GET') {
        return sendJson(res, 200, {
          ratings: buildAllRatingsSummary(db, currentUser?.id || null),
        })
      }

      // Protected endpoints below
      if (!currentUser) {
        return sendJson(res, 401, { message: 'Authentication required.' })
      }

      syncNewCatalogSchemes(db)

      if (reqUrl.pathname === '/api/schemes' && req.method === 'POST') {
        const body = await readJsonBody(req)
        const name = String(body.name || '').trim()
        const shortDescription = String(body.shortDescription || '').trim()
        const category = String(body.category || 'Scholarships').trim() || 'Scholarships'
        const states = Array.isArray(body.states)
          ? body.states.map((s) => String(s || '').trim()).filter(Boolean)
          : []
        const educationLevels = Array.isArray(body.educationLevels)
          ? body.educationLevels.map((e) => String(e || '').trim()).filter(Boolean)
          : []
        const officialUrl = String(body.officialUrl || '').trim()

        if (name.length < 4) {
          return sendJson(res, 400, { message: 'Please enter a valid scholarship or scheme name.' })
        }
        if (states.length === 0) {
          return sendJson(res, 400, { message: 'Select at least one eligible state or All India.' })
        }
        if (educationLevels.length === 0) {
          return sendJson(res, 400, { message: 'Select at least one eligible education level.' })
        }
        if (!shortDescription) {
          return sendJson(res, 400, { message: 'Please add a short description for applicants.' })
        }
        if (officialUrl && !/^https?:\/\//i.test(officialUrl)) {
          return sendJson(res, 400, {
            message: 'Official website URL must start with http:// or https://.',
          })
        }

        const isScholarship = category.toLowerCase().includes('scholarship')
        const verifiedDeadlineIso = body.verifiedDeadlineIso
          ? String(body.verifiedDeadlineIso).trim()
          : null
        const now = new Date()
        const monthYear = now.toLocaleString('en-US', { month: 'short', year: 'numeric' })

        const newScheme = {
          id: slugifySchemeId(name),
          isSample: false,
          isNew: true,
          createdAt: now.toISOString(),
          name,
          category,
          filterTags: isScholarship
            ? ['Scholarship', 'Education', category]
            : [category],
          educationLevels,
          states,
          benefitHighlight: String(body.benefitHighlight || '').trim(),
          eligibleApplicants:
            String(body.eligibleApplicants || '').trim() ||
            `Eligible ${educationLevels.map((e) => EDU_LABEL_BY_VALUE[e] || e).join(', ')} applicants`,
          shortDescription,
          eligibilitySummary:
            String(body.eligibilitySummary || '').trim() || shortDescription,
          keyRequirements: Array.isArray(body.keyRequirements)
            ? body.keyRequirements.map((r) => String(r || '').trim()).filter(Boolean)
            : [shortDescription],
          requiredDocuments: Array.isArray(body.requiredDocuments)
            ? body.requiredDocuments.map((d) => String(d || '').trim()).filter(Boolean)
            : [],
          benefitsAndLimitations: body.benefitHighlight
            ? [String(body.benefitHighlight).trim()]
            : [],
          applicationSteps: [
            'Review the eligibility details and required documents.',
            'Apply on the official portal before the closing date.',
          ],
          lastDate: String(body.lastDate || '').trim() || (verifiedDeadlineIso ? `Closes ${verifiedDeadlineIso}` : 'Check official website'),
          verifiedDeadlineIso,
          lastVerifiedAt: monthYear,
          officialPortalName: String(body.officialPortalName || '').trim() || 'Official Portal',
          officialUrl: officialUrl || 'https://scholarships.gov.in/',
        }

        db.customSchemes.unshift(newScheme)
        const notifiedUserIds = notifyMatchingUsersForScheme(db, newScheme)
        saveDb(db)

        return sendJson(res, 201, {
          scheme: newScheme,
          notifiedUsersCount: notifiedUserIds.length,
          matchedCurrentUser: notifiedUserIds.includes(currentUser.id),
        })
      }

      if (reqUrl.pathname.startsWith('/api/ratings/') && req.method === 'POST') {
        const schemeId = decodeURIComponent(reqUrl.pathname.replace('/api/ratings/', ''))
        if (!schemeId) {
          return sendJson(res, 400, { message: 'schemeId is required.' })
        }
        const body = await readJsonBody(req)
        const rating = Number(body.rating)
        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
          return sendJson(res, 400, { message: 'Rating must be an integer between 1 and 5.' })
        }
        if (!db.ratings[schemeId] || typeof db.ratings[schemeId] !== 'object') {
          db.ratings[schemeId] = {}
        }
        db.ratings[schemeId][currentUser.id] = rating
        saveDb(db)
        return sendJson(res, 200, {
          schemeId,
          ...buildSchemeRatingSummary(db.ratings[schemeId], currentUser.id),
        })
      }

      if (reqUrl.pathname === '/api/schemes/match' && req.method === 'GET') {
        const stateParam = reqUrl.searchParams.get('state') || ''
        const eduParam = reqUrl.searchParams.get('educationLevel') || ''
        const catParam = reqUrl.searchParams.get('category') || ''
        const allowedTags = CATEGORY_MATCH_TAGS[catParam] || []

        const matched = getAllSchemes(db).filter((scheme) => {
          const matchesState =
            !stateParam ||
            stateParam === 'All India / Central Schemes' ||
            !Array.isArray(scheme.states) ||
            scheme.states.includes('All India / Central Schemes') ||
            scheme.states.includes(stateParam)
          const matchesEdu =
            !eduParam ||
            !Array.isArray(scheme.educationLevels) ||
            scheme.educationLevels.includes(eduParam)
          const matchesCat =
            allowedTags.length === 0 ||
            allowedTags.some(
              (tag) =>
                scheme.category.toLowerCase().includes(tag.toLowerCase()) ||
                scheme.filterTags?.includes(tag)
            )
          return matchesState && matchesEdu && matchesCat
        })

        return sendJson(res, 200, { schemes: matched })
      }

      const workspace = ensureUserWorkspace(db, currentUser.id)

      if (reqUrl.pathname === '/api/dashboard' && req.method === 'GET') {
        return sendJson(res, 200, {
          schemes: getAllSchemes(db),
          profile: workspace.profile,
          savedIds: workspace.savedIds,
          trackedApps: workspace.trackedApps,
          recentlyViewedIds: workspace.recentlyViewedIds,
          ratings: buildAllRatingsSummary(db, currentUser.id),
          notifications: workspace.notifications,
          alertPreferences: workspace.alertPreferences,
        })
      }

      if (reqUrl.pathname === '/api/notifications' && req.method === 'GET') {
        return sendJson(res, 200, {
          notifications: workspace.notifications,
          alertPreferences: workspace.alertPreferences,
        })
      }

      if (reqUrl.pathname === '/api/notifications/read-all' && req.method === 'POST') {
        workspace.notifications = workspace.notifications.map((n) => ({ ...n, read: true }))
        saveDb(db)
        return sendJson(res, 200, { notifications: workspace.notifications })
      }

      if (reqUrl.pathname.startsWith('/api/notifications/') && reqUrl.pathname.endsWith('/read') && req.method === 'PATCH') {
        const noteId = decodeURIComponent(
          reqUrl.pathname.slice('/api/notifications/'.length, -'/read'.length)
        )
        workspace.notifications = workspace.notifications.map((n) =>
          n.id === noteId ? { ...n, read: true } : n
        )
        saveDb(db)
        return sendJson(res, 200, { notifications: workspace.notifications })
      }

      if (reqUrl.pathname.startsWith('/api/notifications/') && req.method === 'DELETE') {
        const noteId = decodeURIComponent(reqUrl.pathname.replace('/api/notifications/', ''))
        workspace.notifications = workspace.notifications.filter((n) => n.id !== noteId)
        saveDb(db)
        return sendJson(res, 200, { notifications: workspace.notifications })
      }

      if (reqUrl.pathname === '/api/alert-preferences' && req.method === 'PUT') {
        const body = await readJsonBody(req)
        workspace.alertPreferences = {
          notifyOnNewScholarship: Boolean(body.notifyOnNewScholarship),
        }
        saveDb(db)
        return sendJson(res, 200, { alertPreferences: workspace.alertPreferences })
      }

      if (reqUrl.pathname === '/api/profile' && req.method === 'PUT') {
        const body = await readJsonBody(req)
        workspace.profile = {
          state: String(body.state || ''),
          district: String(body.district || ''),
          educationLevel: String(body.educationLevel || ''),
          courseOrQualification: String(body.courseOrQualification || ''),
          incomeRange: String(body.incomeRange || ''),
          additionalNotes: String(body.additionalNotes || ''),
        }
        saveDb(db)
        return sendJson(res, 200, { profile: workspace.profile })
      }

      if (reqUrl.pathname.startsWith('/api/bookmarks/')) {
        const schemeId = decodeURIComponent(reqUrl.pathname.replace('/api/bookmarks/', ''))
        if (req.method === 'POST') {
          if (!workspace.savedIds.includes(schemeId)) {
            workspace.savedIds.unshift(schemeId)
          }
          saveDb(db)
          return sendJson(res, 200, { savedIds: workspace.savedIds })
        }
        if (req.method === 'DELETE') {
          workspace.savedIds = workspace.savedIds.filter((id) => id !== schemeId)
          saveDb(db)
          return sendJson(res, 200, { savedIds: workspace.savedIds })
        }
      }

      if (reqUrl.pathname === '/api/applications' && req.method === 'PUT') {
        const body = await readJsonBody(req)
        const schemeId = String(body.schemeId || '')
        if (!schemeId) {
          return sendJson(res, 400, { message: 'schemeId is required.' })
        }
        const entry = {
          schemeId,
          schemeName: String(body.schemeName || schemeId),
          status: String(body.status || 'Interested'),
          notes: String(body.notes || ''),
          updatedAt: new Date().toISOString().slice(0, 10),
        }
        const idx = workspace.trackedApps.findIndex((a) => a.schemeId === schemeId)
        if (idx >= 0) {
          workspace.trackedApps[idx] = entry
        } else {
          workspace.trackedApps.unshift(entry)
        }
        saveDb(db)
        return sendJson(res, 200, { trackedApps: workspace.trackedApps })
      }

      if (reqUrl.pathname.startsWith('/api/applications/') && req.method === 'DELETE') {
        const schemeId = decodeURIComponent(reqUrl.pathname.replace('/api/applications/', ''))
        workspace.trackedApps = workspace.trackedApps.filter((a) => a.schemeId !== schemeId)
        saveDb(db)
        return sendJson(res, 200, { trackedApps: workspace.trackedApps })
      }

      if (reqUrl.pathname === '/api/recent' && req.method === 'POST') {
        const body = await readJsonBody(req)
        const schemeId = String(body.schemeId || '')
        if (schemeId) {
          workspace.recentlyViewedIds = [
            schemeId,
            ...workspace.recentlyViewedIds.filter((id) => id !== schemeId),
          ].slice(0, 5)
          saveDb(db)
        }
        return sendJson(res, 200, { recentlyViewedIds: workspace.recentlyViewedIds })
      }

      if (reqUrl.pathname === '/api/feedback' && req.method === 'POST') {
        const body = await readJsonBody(req)
        const message = String(body.message || '').trim()
        if (message.length < 10) {
          return sendJson(res, 400, { message: 'Feedback message must be at least 10 characters.' })
        }
        db.feedback.push({
          id: crypto.randomUUID(),
          userId: currentUser.id,
          category: String(body.category || 'General Feedback'),
          message,
          rating: body.rating ? Number(body.rating) : null,
          createdAt: new Date().toISOString(),
        })
        saveDb(db)
        return sendJson(res, 201, {
          message: 'Thank you — your feedback has been saved.',
        })
      }

      return sendJson(res, 404, { message: 'API route not found.' })
    } catch (err) {
      return sendJson(res, 500, { message: err.message || 'Internal server error.' })
    }
  })
}

export function localApiPlugin() {
  return {
    name: 'schemefinder-local-api',
    configureServer(server) {
      attachApiMiddleware(server)
    },
    configurePreviewServer(server) {
      attachApiMiddleware(server)
    },
  }
}
