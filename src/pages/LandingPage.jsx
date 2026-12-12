import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { EligibilitySearch } from '../components/EligibilitySearch'
import { HowItWorks } from '../components/HowItWorks'
import { FeaturedOpportunities } from '../components/FeaturedOpportunities'
import { KeyFeatures } from '../components/KeyFeatures'
import { TrustTransparency } from '../components/TrustTransparency'
import { FinalCTA } from '../components/FinalCTA'
import { SchemeDetailModal } from '../components/SchemeDetailModal'

export function LandingPage() {
  const [selectedScheme, setSelectedScheme] = useState(null)
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '')
      const el = document.getElementById(targetId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [location.hash])

  return (
    <main>
      <Hero>
        <EligibilitySearch onSelectScheme={setSelectedScheme} />
      </Hero>
      <HowItWorks />
      <FeaturedOpportunities onSelectScheme={setSelectedScheme} />
      <KeyFeatures />
      <TrustTransparency />
      <FinalCTA />
      <SchemeDetailModal
        scheme={selectedScheme}
        onClose={() => setSelectedScheme(null)}
      />
    </main>
  )
}
