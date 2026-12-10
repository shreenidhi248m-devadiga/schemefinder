// Sample development dataset used only when live backend data is unavailable.
// No deadlines, benefit amounts, or unverified eligibility rules are fabricated.
export const SAMPLE_FEATURED_SCHEMES = [
  {
    id: 'sample-nsp-central',
    isSample: true,
    name: 'Central Sector & State Scholarship Portals',
    category: 'Scholarships & Education',
    eligibleApplicants: 'Eligible school, undergraduate, and postgraduate students',
    keyRequirements: [
      'Review active central and state schemes listed on the official National Scholarship Portal.',
      'Exact income, category, and academic criteria vary by individual scheme.',
    ],
    lastDate: null, // Only displayed when verified from official records
    lastVerifiedAt: null,
    officialPortalName: 'National Scholarship Portal (NSP)',
    officialUrl: 'https://scholarships.gov.in/',
    summary:
      'Sample preview card demonstrating how verified scholarship listings appear in SchemeFinder AI. Always consult the official National Scholarship Portal for active schemes, official guidelines, and current application windows.',
  },
  {
    id: 'sample-myscheme-citizen',
    isSample: true,
    name: 'National Citizen Welfare & Benefit Directory',
    category: 'Financial Inclusion & Welfare',
    eligibleApplicants: 'Students, citizens, households, and senior citizens',
    keyRequirements: [
      'Filter central and state citizen welfare schemes directly on the official myScheme portal.',
      'Check Aadhaar, domicile, and category documentation requirements on the source page.',
    ],
    lastDate: null,
    lastVerifiedAt: null,
    officialPortalName: 'myScheme Official Portal',
    officialUrl: 'https://www.myscheme.gov.in/',
    summary:
      'Sample preview card illustrating citizen welfare discovery. SchemeFinder AI links directly to official government portals so applicants can confirm official terms before applying.',
  },
  {
    id: 'sample-skill-india',
    isSample: true,
    name: 'Skill Training & Apprenticeship Programs',
    category: 'Skill Development & Employment',
    eligibleApplicants: 'Youth, diploma holders, graduates, and job seekers',
    keyRequirements: [
      'Explore accredited training courses and apprenticeship opportunities via official portals.',
      'Age, qualification, and sector prerequisites depend on the chosen program.',
    ],
    lastDate: null,
    lastVerifiedAt: null,
    officialPortalName: 'Skill India Digital Hub',
    officialUrl: 'https://www.skillindiadigital.gov.in/',
    summary:
      'Sample preview card for vocational training and employability programs. Verify current batch enrollment and eligibility directly on Skill India Digital Hub.',
  },
  {
    id: 'sample-ncs-career',
    isSample: true,
    name: 'Employment & Career Guidance Services',
    category: 'Skill Development & Employment',
    eligibleApplicants: 'Job seekers, students, and career counselors',
    keyRequirements: [
      'Register on the official portal to view verified job fairs, career guidance, and skill links.',
      'Eligibility varies by specific employer or state employment exchange listing.',
    ],
    lastDate: null,
    lastVerifiedAt: null,
    officialPortalName: 'National Career Service (NCS)',
    officialUrl: 'https://www.ncs.gov.in/',
    summary:
      'Sample preview card showing how career and employment support resources are categorized with direct official portal attribution.',
  },
]
