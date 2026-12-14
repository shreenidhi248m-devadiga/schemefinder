import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { VERIFIED_SCHEMES } from '../src/data/schemes.js'

const CATEGORY_MATCH_TAGS = {
  scholarships: ['Scholarship', 'Education', 'Scholarships'],
  skills: ['Skills & Jobs', 'Skill Development', 'Employment'],
  welfare: ['Financial Assistance', 'Women & Child Welfare', 'Women & Children', 'Financial Services'],
  agriculture: ['Agriculture'],
  healthcare: ['Healthcare'],
  entrepreneurship: ['Small Business', 'Entrepreneurship'],
}

const COOKIE_NAME = 'sf_session'
const DATA_DIR = path.resolve(process.cwd(), '.data')
const DB_PATH = path.join(DATA_DIR, 'db.json')
const SECRET_PATH = path.join(DATA_DIR, 'session.secret')

const DEMO_ACCOUNT = {
  email: 'demo@schemefinder.local',
  password: 'DemoUser@123',
  fullName: '',
  state: 'Maharashtra',
  educationLevel: 'undergraduate',
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
}

function getSessionSecret() {
  ensureDataDir()
  if (fs.existsSync(SECRET_PATH)) {
    return fs.readFileSync(SECRET_PATH, 'utf8').trim()
  }
  const secret = crypto.randomBytes(32).toString('hex')
  fs.writeFileSync(SECRET_PATH, secret, 'utf8')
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
  if (!fs.existsSync(DB_PATH)) {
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
        },
      },
      feedback: [],
      ratings: {},
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), 'utf8')
    return initial
  }

  try {
    const parsed = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'))
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      workspaces: parsed.workspaces && typeof parsed.workspaces === 'object' ? parsed.workspaces : {},
      feedback: Array.isArray(parsed.feedback) ? parsed.feedback : [],
      ratings: parsed.ratings && typeof parsed.ratings === 'object' ? parsed.ratings : {},
    }
  } catch {
    return { users: [], workspaces: {}, feedback: [], ratings: {} }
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
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8')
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
    }
  }
  return db.workspaces[userId]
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

        const matched = VERIFIED_SCHEMES.filter((scheme) => {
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
          profile: workspace.profile,
          savedIds: workspace.savedIds,
          trackedApps: workspace.trackedApps,
          recentlyViewedIds: workspace.recentlyViewedIds,
          ratings: buildAllRatingsSummary(db, currentUser.id),
          notifications: [],
        })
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
