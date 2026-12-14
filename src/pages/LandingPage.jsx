import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { EligibilitySearch } from '../components/EligibilitySearch'
import { HowItWorks } from '../components/HowItWorks'
import { FeaturedOpportunities } from '../components/FeaturedOpportunities'
import { KeyFeatures } from '../components/KeyFeatures'
import { TrustTransparency } from '../components/TrustTransparency'
import { FinalCTA } from '../components/FinalCTA'
import { SchemeDetailModal } from '../components/SchemeDetailModal'
import { AuthModal } from '../components/AuthModal'
import { useAuth } from '../context/AuthContext'

export function LandingPage() {
  const [selectedScheme, setSelectedScheme] = useState(null)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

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

  const handleSelectScheme = (scheme) => {
    if (!isAuthenticated) {
      setAuthModalOpen(true)
      return
    }
    setSelectedScheme(scheme)
  }

  const handleOfficialLinkClick = (event) => {
    if (!isAuthenticated) {
      event.preventDefault()
      setAuthModalOpen(true)
    }
  }

  return (
    <main>
      <Hero>
        <EligibilitySearch
          onSelectScheme={handleSelectScheme}
          onOfficialLinkClick={handleOfficialLinkClick}
        />
      </Hero>
      <HowItWorks />
      <FeaturedOpportunities
        onSelectScheme={handleSelectScheme}
        onOfficialLinkClick={handleOfficialLinkClick}
      />
      <KeyFeatures />
      <TrustTransparency />
      <FinalCTA />
      <SchemeDetailModal
        scheme={selectedScheme}
        onClose={() => setSelectedScheme(null)}
      />
      <AuthModal
        open={authModalOpen}
        initialMode="login"
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={() => {
          setAuthModalOpen(false)
          navigate('/dashboard')
        }}
      />
    </main>
  )
}
