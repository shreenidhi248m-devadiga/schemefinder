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
import { fetchSchemeRatings, submitSchemeRating } from '../services/schemeService'

export function LandingPage() {
  const [selectedScheme, setSelectedScheme] = useState(null)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [ratings, setRatings] = useState({})
  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    const controller = new AbortController()
    fetchSchemeRatings(controller.signal).then(setRatings)
    return () => controller.abort()
  }, [isAuthenticated])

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

  const handleRateScheme = async (schemeId, value) => {
    if (!isAuthenticated) {
      setAuthModalOpen(true)
      return
    }
    try {
      const updated = await submitSchemeRating(schemeId, value)
      setRatings((prev) => ({
        ...prev,
        [schemeId]: {
          average: updated.average,
          count: updated.count,
          userRating: updated.userRating,
        },
      }))
    } catch (err) {
      if (err.status === 401) {
        setAuthModalOpen(true)
      }
    }
  }

  return (
    <main>
      <Hero>
        <EligibilitySearch
          ratings={ratings}
          onSelectScheme={handleSelectScheme}
          onOfficialLinkClick={handleOfficialLinkClick}
          onRateScheme={handleRateScheme}
        />
      </Hero>
      <HowItWorks />
      <FeaturedOpportunities
        ratings={ratings}
        onSelectScheme={handleSelectScheme}
        onOfficialLinkClick={handleOfficialLinkClick}
        onRateScheme={handleRateScheme}
      />
      <KeyFeatures />
      <TrustTransparency />
      <FinalCTA />
      <SchemeDetailModal
        scheme={selectedScheme}
        onClose={() => setSelectedScheme(null)}
        ratingInfo={selectedScheme ? ratings[selectedScheme.id] : undefined}
        onRateScheme={handleRateScheme}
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
