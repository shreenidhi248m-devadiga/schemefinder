// Verified central government schemes sourced from official portals (December 2026).
// Deadlines reflect ongoing rolling enrollment or official portal academic cycles.
export const VERIFIED_SCHEMES = [
  {
    id: 'pm-usp-csss',
    isSample: false,
    name: 'PM-USP Central Sector Scheme of Scholarship (CSSS)',
    category: 'Scholarships & Education',
    filterTags: ['Education', 'Scholarship', 'Financial Assistance'],
    educationLevels: ['undergraduate', 'postgraduate'],
    states: ['All India / Central Schemes'],
    benefitHighlight: '₹12,000 – ₹20,000 / year',
    eligibleApplicants: 'College students who scored in the top 20% in Class 12',
    shortDescription:
      'Provides annual financial support to meritorious college and university students from lower-income families.',
    eligibilitySummary:
      'Top 20% in Class 12 board results, regular UG/PG enrollment, annual family income ≤ ₹4.5 lakh, and no other government scholarship.',
    keyRequirements: [
      'Score in the top 20% of your Class 12 results from a recognized board.',
      'Study in a regular undergraduate or postgraduate course; family income must be ₹4.5 lakh a year or less.',
      'Do not receive another government scholarship. Complete one-time registration (OTR) on NSP.',
    ],
    requiredDocuments: [
      'Aadhaar card or Aadhaar Enrolment ID for One-Time Registration (OTR)',
      'Class 12 marksheet and college enrollment verification (check NSP for state-specific circulars)',
      'Family income certificate issued by the competent authority',
    ],
    benefitsAndLimitations: [
      '₹12,000 per year for the first 3 years of undergraduate study.',
      '₹20,000 per year for the 4th & 5th years of professional/integrated courses and postgraduate study.',
      'Excludes diploma, distance learning, correspondence courses, and students who took a gap year after Class 12.',
    ],
    applicationSteps: [
      'Complete One-Time Registration (OTR) on the National Scholarship Portal (NSP).',
      'Select PM-USP Central Sector Scheme of Scholarship and fill in academic and income details.',
      'Submit the form online before the active NSP cycle cutoff and track verification by your institution.',
    ],
    lastDate: "Check the NSP website for this year's dates",
    verifiedDeadlineIso: null,
    lastVerifiedAt: 'Dec 2026',
    officialPortalName: 'National Scholarship Portal (NSP)',
    officialUrl: 'https://scholarships.gov.in/',
  },
  {
    id: 'pm-kisan-samman-nidhi',
    isSample: false,
    name: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
    category: 'Agriculture & Rural Support',
    filterTags: ['Agriculture', 'Financial Assistance'],
    educationLevels: ['general', 'pre-matric', 'post-matric', 'diploma', 'undergraduate', 'postgraduate', 'doctoral'],
    states: ['All India / Central Schemes'],
    benefitHighlight: '₹6,000 / year via DBT',
    eligibleApplicants: 'Families who own cultivable farmland',
    shortDescription:
      'Provides direct annual income support to eligible landholding farmer families across India.',
    eligibilitySummary:
      'Landholding farmer families owning cultivable land; excludes income-tax payers, institutional landholders, and high-income pensioners.',
    keyRequirements: [
      'Your family (husband, wife, and minor children) must own cultivable farmland.',
      'Some people cannot apply, including income-tax payers, institutional landholders, and certain government employees or pensioners.',
      'Aadhaar seeding, verified state land records, and mandatory online e-KYC are required.',
    ],
    requiredDocuments: [
      'Aadhaar card for authentication and e-KYC',
      'Landholding ownership records matching state land revenue data',
      'Aadhaar-seeded bank account details for Direct Benefit Transfer (DBT)',
    ],
    benefitsAndLimitations: [
      '₹6,000 per year paid in three equal ₹2,000 installments directly to bank accounts.',
      'Excludes serving/retired officers, professionals (doctors, engineers, lawyers, CAs, architects), and pensioners receiving ₹10,000+/month (MTS/Group D exempted).',
    ],
    applicationSteps: [
      'Visit the PM-KISAN portal and open Farmer’s Corner to register or check "Know Your Status".',
      'Complete Aadhaar e-KYC and ensure land records are verified by your state revenue authority.',
    ],
    lastDate: 'Applications are open year-round',
    verifiedDeadlineIso: null,
    lastVerifiedAt: 'Dec 2026',
    officialPortalName: 'PM-KISAN Official Portal',
    officialUrl: 'https://pmkisan.gov.in/',
  },
  {
    id: 'ayushman-bharat-pmjay',
    isSample: false,
    name: 'Ayushman Bharat — Pradhan Mantri Jan Arogya Yojana (PM-JAY)',
    category: 'Healthcare & Insurance',
    filterTags: ['Financial Assistance'],
    educationLevels: ['general', 'pre-matric', 'post-matric', 'diploma', 'undergraduate', 'postgraduate', 'doctoral'],
    states: ['All India / Central Schemes'],
    benefitHighlight: 'Secondary & Tertiary Hospital Cover',
    eligibleApplicants: 'Eligible families and all Indian citizens aged 70+',
    shortDescription:
      'Public health assurance scheme covering secondary and tertiary hospitalization at empaneled hospitals.',
    eligibilitySummary:
      'Rural families under SECC 2011 criteria, listed urban occupational workers, and all citizens aged 70+ regardless of income.',
    keyRequirements: [
      'Rural households meeting SECC 2011 deprivation parameters or listed urban worker categories.',
      'All Indian citizens aged 70 or older qualify under Ayushman Vay Vandana, regardless of income.',
      'Verify if your family is listed on the NHA beneficiary portal using Aadhaar or a ration card.',
    ],
    requiredDocuments: [
      'Aadhaar card (also used to verify age 70+ eligibility)',
      'Ration card / Family ID or state-recognized household record (verify exact list on NHA portal)',
    ],
    benefitsAndLimitations: [
      'Covers secondary and tertiary care hospitalization across empaneled public and private hospitals.',
      'Eligibility depends on inclusion in official SECC/state records or meeting the 70+ age criterion.',
    ],
    applicationSteps: [
      'Visit beneficiary.nha.gov.in or pmjay.gov.in and select "Am I Eligible".',
      'Authenticate via mobile OTP and search using your Aadhaar number, Ration Card, or Family ID.',
      'Download your Ayushman Card once verified.',
    ],
    lastDate: 'Applications are open year-round',
    verifiedDeadlineIso: null,
    lastVerifiedAt: 'Dec 2026',
    officialPortalName: 'National Health Authority (PM-JAY)',
    officialUrl: 'https://beneficiary.nha.gov.in/',
  },
  {
    id: 'pm-mudra-yojana',
    isSample: false,
    name: 'Pradhan Mantri Mudra Yojana (PMMY)',
    category: 'Entrepreneurship & MSME',
    filterTags: ['Financial Assistance'],
    educationLevels: ['general', 'diploma', 'undergraduate', 'postgraduate'],
    states: ['All India / Central Schemes'],
    benefitHighlight: 'Up to ₹20 Lakh Collateral-Free Credit',
    eligibleApplicants: 'Small businesses looking for a business loan',
    shortDescription:
      'Facilitates collateral-free institutional loans for non-corporate, non-farm micro and small enterprises.',
    eligibilitySummary:
      'Indian citizens starting or running non-farm income-generating businesses with a clean credit track record.',
    keyRequirements: [
      'For small businesses in manufacturing, trading, services, and allied agricultural activities.',
      'Collateral-free tiers: Shishu (up to ₹50,000), Kishore (₹50,001–₹5L), Tarun (₹5L–₹10L), and Tarun Plus (up to ₹20L).',
      'Applicant must not be a defaulter to any bank or financial institution.',
    ],
    requiredDocuments: [
      'Identity and address proof, business plan/activity details, and bank statements (varies by lender; confirm on JanSamarth / bank portal).',
    ],
    benefitsAndLimitations: [
      'No collateral or security required for sanctioned loans across Shishu, Kishore, Tarun, and Tarun Plus tiers.',
      'Tarun Plus (above ₹10L up to ₹20L) applies to entrepreneurs who availed and repaid earlier Tarun loans.',
      'Loans are subject to lender credit appraisal and repayment terms.',
    ],
    applicationSteps: [
      'Review loan categories and lender eligibility on mudra.org.in or the JanSamarth portal.',
      'Prepare your business proposal and apply through a participating commercial bank, RRB, MFI, or NBFC.',
    ],
    lastDate: 'Apply through participating lenders year-round',
    verifiedDeadlineIso: null,
    lastVerifiedAt: 'Dec 2026',
    officialPortalName: 'MUDRA Official Portal',
    officialUrl: 'https://www.mudra.org.in/',
  },
  {
    id: 'pmmvy-maternity',
    isSample: false,
    name: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
    category: 'Women & Child Welfare',
    filterTags: ['Women & Child Welfare', 'Financial Assistance'],
    educationLevels: ['general', 'pre-matric', 'post-matric', 'diploma', 'undergraduate', 'postgraduate'],
    states: ['All India / Central Schemes'],
    benefitHighlight: '₹5,000 – ₹6,000 Cash Incentive via DBT',
    eligibleApplicants:
      'Pregnant women and lactating mothers (aged 18 yrs 7 mos to 55 yrs) from eligible categories',
    shortDescription:
      'Conditional maternity benefit scheme providing direct cash incentives for first child and second girl child.',
    eligibilitySummary:
      'Women aged 18 yrs 7 mos–55 yrs from SC/ST, BPL, PM-JAY, e-Shram, PM-KISAN, MGNREGA, or Divyangjan categories (excludes government employees).',
    keyRequirements: [
      'Available for the first living child, and for a second living child if the second child is a girl.',
      'Applies to women belonging to socially/economically disadvantaged categories (SC/ST, BPL, PM-JAY, e-Shram, MGNREGA, PM-KISAN, Divyangjan, or prescribed income criteria).',
      'Central/State government and PSU employees receiving paid maternity leave are excluded.',
    ],
    requiredDocuments: [
      'Aadhaar card and bank/post office account details linked for DBT',
      'Category/inclusion proof (e.g., SC/ST certificate, BPL card, e-Shram, PM-JAY, MGNREGA, or income proof — check pmmvy.wcd.gov.in)',
      'MCP (Mother and Child Protection) card / health milestone registration',
    ],
    benefitsAndLimitations: [
      '₹5,000 paid via DBT in milestone-linked installments for the first living child.',
      '₹6,000 provided as a single post-birth incentive when the second child is a girl.',
    ],
    applicationSteps: [
      'Register at your nearest Anganwadi Centre / health facility or via the official PMMVY portal (pmmvy.wcd.gov.in).',
      'Submit identity, bank account, and category verification documents along with MCP milestones.',
    ],
    lastDate: 'Applications are open year-round',
    verifiedDeadlineIso: null,
    lastVerifiedAt: 'Dec 2026',
    officialPortalName: 'PMMVY Official Portal (MWCD)',
    officialUrl: 'https://pmmvy.wcd.gov.in/',
  },
]

export const VERIFIED_FEATURED_SCHEMES = VERIFIED_SCHEMES.slice(0, 4)
