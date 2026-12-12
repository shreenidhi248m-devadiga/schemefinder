import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Info } from 'lucide-react'

const PAGE_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How we use your account and profile details.',
    sections: [
      {
        heading: 'Details You Share',
        body: 'We use details you enter, such as your state, education level, and scheme type, to show relevant options.',
      },
      {
        heading: 'No Sale of Personal Information',
        body: 'We do not sell your personal details to advertisers or unapproved third parties.',
      },
      {
        heading: 'External Government Portals',
        body: 'When you open an official link, that website’s privacy rules apply.',
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    subtitle: 'Rules for using SchemeFinder AI.',
    sections: [
      {
        heading: 'Using This Site',
        body: 'We share public scheme information to help you find options. We do not apply for you.',
      },
      {
        heading: 'User Responsibility',
        body: 'Check the full rules, documents, and dates on the official website before you apply.',
      },
    ],
  },
  disclaimer: {
    title: 'Platform Disclaimer',
    subtitle: 'Who runs this site and what its information means.',
    sections: [
      {
        heading: 'Not a Government Website',
        body: 'SchemeFinder AI is independent. It is not run or approved by a central or state government office unless we say so.',
      },
      {
        heading: 'No Guarantee of Approval',
        body: 'Finding a scheme here does not guarantee that you qualify or will receive support. The office running the scheme makes the final decision.',
      },
      {
        heading: 'Verification Dates & Official Links',
        body: 'When available, we show the official link and the date we last checked the details.',
      },
    ],
  },
  contact: {
    title: 'Contact & Feedback',
    subtitle: 'Report a broken link, suggest a scheme, or share feedback.',
    sections: [
      {
        heading: 'Contact Us',
        body: 'Our contact form is not active yet. We have not connected it to a support team.',
      },
      {
        heading: 'Reporting Incorrect Scheme Details',
        body: 'If a date or link is wrong, share the scheme name and its official website so we can check it.',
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
                The contact form is not active yet, so your message will not be sent.
              </p>
            </div>
          )}
        </article>
      </div>
    </main>
  )
}
