import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Info } from 'lucide-react'

const PAGE_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How SchemeFinder AI handles eligibility inputs and account data.',
    sections: [
      {
        heading: 'Information You Provide',
        body: 'SchemeFinder AI collects only the eligibility criteria you choose to enter (such as state, education level, and scheme category) to filter relevant opportunities.',
      },
      {
        heading: 'No Sale of Personal Information',
        body: 'We do not sell personal details to third-party marketers or unauthorized intermediaries.',
      },
      {
        heading: 'External Government Portals',
        body: 'When you click an official application link, you leave SchemeFinder AI and are governed by the privacy policy of the destination government portal.',
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    subtitle: 'Conditions for using the SchemeFinder AI discovery platform.',
    sections: [
      {
        heading: 'Informational Discovery Tool',
        body: 'SchemeFinder AI organizes publicly available scheme summaries to help students and citizens identify potential opportunities. We do not submit applications on your behalf.',
      },
      {
        heading: 'User Responsibility',
        body: 'Applicants are responsible for reviewing complete eligibility guidelines, required documents, and current deadlines on official portals before applying.',
      },
    ],
  },
  disclaimer: {
    title: 'Platform Disclaimer',
    subtitle: 'Important transparency notice regarding affiliation and approvals.',
    sections: [
      {
        heading: 'No Government Affiliation',
        body: 'SchemeFinder AI is an independent technology platform. We are not affiliated with, endorsed by, or acting on behalf of any central or state government department unless explicitly stated.',
      },
      {
        heading: 'No Guarantee of Approval',
        body: 'Discovering a scheme through SchemeFinder AI does not guarantee eligibility confirmation, selection, or benefit disbursement. Final decisions rest solely with the administering authority.',
      },
      {
        heading: 'Verification Dates & Official Links',
        body: 'Where verified records are available, SchemeFinder AI displays the official source link and the date information was last verified.',
      },
    ],
  },
  contact: {
    title: 'Contact & Feedback',
    subtitle: 'Report an outdated link, suggest a scheme source, or share product feedback.',
    sections: [
      {
        heading: 'How to Reach Us',
        body: 'Once your backend support/feedback endpoint is connected via VITE_API_BASE_URL, submitted inquiries and scheme correction requests can be routed directly to your team.',
      },
      {
        heading: 'Reporting Incorrect Scheme Details',
        body: 'If you notice a changed deadline or broken official portal URL, please reference the scheme name and official government circular link so maintainers can verify and update the listing.',
      },
    ],
  },
}

export function LegalPage({ pageKey = 'disclaimer' }) {
  const content = PAGE_CONTENT[pageKey] || PAGE_CONTENT.disclaimer

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pageKey])

  return (
    <main className="min-h-[calc(100vh-14rem)] bg-slate-50/70 py-14 sm:py-20 dark:bg-navy-950">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-navy-900 dark:text-slate-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <article className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 dark:border-slate-800 dark:bg-navy-900">
          <h1 className="font-display text-3xl font-bold text-navy-900 dark:text-white">
            {content.title}
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{content.subtitle}</p>

          <div className="mt-8 space-y-6 border-t border-slate-100 pt-7 dark:border-slate-800">
            {content.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-lg font-bold text-navy-900 dark:text-white">
                  {section.heading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          {pageKey === 'contact' && (
            <div className="mt-8 flex items-start gap-3 rounded-xl border border-navy-100 bg-navy-50/70 p-4 text-xs text-slate-700 dark:border-slate-700 dark:bg-navy-950/80 dark:text-slate-300">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <p>
                Contact form submission is intentionally disabled until a live backend API or email
                service is connected, ensuring no messages appear sent when unrouted.
              </p>
            </div>
          )}
        </article>
      </div>
    </main>
  )
}
