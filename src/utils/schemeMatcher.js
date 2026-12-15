const CATEGORY_MATCH_TAGS = {
  scholarships: ['Scholarship', 'Education', 'Scholarships'],
  skills: ['Skills & Jobs', 'Skill Development', 'Employment'],
  welfare: [
    'Financial Assistance',
    'Women & Child Welfare',
    'Women & Children',
    'Financial Services',
  ],
  agriculture: ['Agriculture'],
  healthcare: ['Healthcare'],
  entrepreneurship: ['Small Business', 'Entrepreneurship'],
}

const PRIMARY_CATEGORY_NAMES = {
  scholarships: ['scholarships', 'scholarship', 'education'],
  skills: ['skills & jobs', 'skill development', 'employment'],
  welfare: [
    'women & children',
    'women & child welfare',
    'financial assistance',
    'financial services',
  ],
  agriculture: ['agriculture'],
  healthcare: ['healthcare'],
  entrepreneurship: ['small business', 'entrepreneurship'],
}

export const SORT_OPTIONS = [
  { value: 'relevance', label: 'Best Match (State First)' },
  { value: 'deadline', label: 'Soonest Deadline' },
  { value: 'amount-desc', label: 'Highest Benefit Amount' },
  { value: 'name-asc', label: 'Name (A–Z)' },
]

export function parseBenefitAmountInr(benefitHighlight) {
  const text = String(benefitHighlight || '').toLowerCase()
  if (!text.includes('₹')) return 0

  const matches = [...text.matchAll(/₹\s*([\d,]+(?:\.\d+)?)\s*(lakh|lakhs|crore|crores)?/gi)]
  if (matches.length === 0) return 0

  let maxAmount = 0
  for (const m of matches) {
    const rawNum = Number(String(m[1]).replace(/,/g, ''))
    if (Number.isNaN(rawNum)) continue
    const unit = (m[2] || '').toLowerCase()
    let val = rawNum
    if (unit.startsWith('lakh')) val *= 100000
    else if (unit.startsWith('crore')) val *= 10000000
    if (text.includes('a month') || text.includes('/month') || text.includes('per month')) {
      val *= 10
    }
    if (val > maxAmount) maxAmount = val
  }
  return maxAmount
}

export function matchesSchemeCriteria(scheme, { state = '', educationLevel = '', category = '' } = {}) {
  const stateParam = String(state || '').trim()
  const eduParam = String(educationLevel || '').trim()
  const catParam = String(category || '').trim()

  const schemeStates = Array.isArray(scheme.states) ? scheme.states : []
  let matchesState = true
  if (stateParam === 'All India / Central Schemes') {
    matchesState = schemeStates.includes('All India / Central Schemes')
  } else if (stateParam) {
    matchesState =
      schemeStates.includes(stateParam) ||
      schemeStates.includes('All India / Central Schemes')
  }

  const schemeEdus = Array.isArray(scheme.educationLevels) ? scheme.educationLevels : []
  const matchesEdu = !eduParam || schemeEdus.includes(eduParam)

  const allowedTags = CATEGORY_MATCH_TAGS[catParam] || []
  const searchable = [scheme.category, ...(scheme.filterTags || [])]
    .filter(Boolean)
    .map((val) => val.toLowerCase())

  const matchesCat =
    allowedTags.length === 0 ||
    allowedTags.some((tag) => searchable.some((val) => val.includes(tag.toLowerCase())))

  return matchesState && matchesEdu && matchesCat
}

function getRelevanceScore(scheme, { state = '', category = '' } = {}) {
  const stateParam = String(state || '').trim()
  const catParam = String(category || '').trim()
  const schemeStates = Array.isArray(scheme.states) ? scheme.states : []

  let score = 0

  // 1. State-specific schemes always outrank generic All-India schemes when a state is selected
  if (stateParam && stateParam !== 'All India / Central Schemes') {
    if (schemeStates.includes(stateParam) && !schemeStates.includes('All India / Central Schemes')) {
      score += 1000
    } else if (schemeStates.includes(stateParam)) {
      score += 800
    } else if (schemeStates.includes('All India / Central Schemes')) {
      score += 200
    }
  }

  // 2. Primary category match outranks secondary tag match
  if (catParam) {
    const primaryNames = PRIMARY_CATEGORY_NAMES[catParam] || []
    const primaryCat = String(scheme.category || '').toLowerCase()
    if (primaryNames.some((name) => primaryCat.includes(name))) {
      score += 150
    }
  }

  // 3. Newly published scholarships/schemes get a slight priority bump
  if (scheme.isNew) {
    score += 80
  }

  // 4. Verified deadline & explicit rupee amount
  if (scheme.verifiedDeadlineIso) {
    score += 40
  }
  if (parseBenefitAmountInr(scheme.benefitHighlight) > 0) {
    score += 25
  }

  return score
}

export function sortMatchedSchemes(schemes, { state = '', category = '', sortBy = 'relevance' } = {}) {
  const list = [...schemes]

  if (sortBy === 'name-asc') {
    return list.sort((a, b) => a.name.localeCompare(b.name))
  }

  if (sortBy === 'deadline') {
    return list.sort((a, b) => {
      const aIso = a.verifiedDeadlineIso || ''
      const bIso = b.verifiedDeadlineIso || ''
      if (aIso && bIso) {
        const cmp = aIso.localeCompare(bIso)
        if (cmp !== 0) return cmp
      } else if (aIso) {
        return -1
      } else if (bIso) {
        return 1
      }
      return getRelevanceScore(b, { state, category }) - getRelevanceScore(a, { state, category }) || a.name.localeCompare(b.name)
    })
  }

  if (sortBy === 'amount-desc') {
    return list.sort((a, b) => {
      const diff = parseBenefitAmountInr(b.benefitHighlight) - parseBenefitAmountInr(a.benefitHighlight)
      if (diff !== 0) return diff
      return getRelevanceScore(b, { state, category }) - getRelevanceScore(a, { state, category }) || a.name.localeCompare(b.name)
    })
  }

  // Default: 'relevance' (Best Match: state-specific first, primary category, deadline, benefit, A-Z)
  return list.sort((a, b) => {
    const scoreDiff = getRelevanceScore(b, { state, category }) - getRelevanceScore(a, { state, category })
    if (scoreDiff !== 0) return scoreDiff

    if (a.verifiedDeadlineIso && b.verifiedDeadlineIso) {
      const isoCmp = a.verifiedDeadlineIso.localeCompare(b.verifiedDeadlineIso)
      if (isoCmp !== 0) return isoCmp
    }
    return a.name.localeCompare(b.name)
  })
}

export function matchAndSortSchemes(schemes, criteria = {}) {
  const filtered = (schemes || []).filter((scheme) => matchesSchemeCriteria(scheme, criteria))
  return sortMatchedSchemes(filtered, criteria)
}
