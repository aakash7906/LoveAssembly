import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DesktopDeviceFrame } from '@/components/layout/DesktopDeviceFrame'
import { Layout } from '@/components/layout/Layout'
import { OnboardingScreen } from '@/components/onboarding/OnboardingScreen'
import { SplashScreen } from '@/components/onboarding/SplashScreen'
import { AboutPage } from '@/pages/AboutPage'
import { EventsPage } from '@/pages/EventsPage'
import { GalleryPage } from '@/pages/GalleryPage'
import { GivePage } from '@/pages/GivePage'
import { HomePage } from '@/pages/HomePage'
import { ProfilePage } from '@/pages/ProfilePage'
import { ServiceDetailPage } from '@/pages/ServiceDetailPage'
import { ServicesPage } from '@/pages/ServicesPage'
import { VisitPage } from '@/pages/VisitPage'

type IntroStage = 'splash' | 'onboarding' | 'app'

export function App() {
  const [stage, setStage] = useState<IntroStage>('splash')

  useEffect(() => {
    const handleReplay = () => {
      setStage('splash')
    }
    window.addEventListener('loveassembly:replay-intro', handleReplay)
    return () => window.removeEventListener('loveassembly:replay-intro', handleReplay)
  }, [])

  const handleSplashFinish = () => {
    setStage('onboarding')
  }

  const handleOnboardingComplete = () => {
    if (window.location.pathname !== '/') {
      window.history.replaceState(null, '', '/')
    }
    setStage('app')
  }

  if (stage === 'splash') {
    return (
      <DesktopDeviceFrame>
        <SplashScreen onFinish={handleSplashFinish} />
      </DesktopDeviceFrame>
    )
  }

  if (stage === 'onboarding') {
    return (
      <DesktopDeviceFrame>
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      </DesktopDeviceFrame>
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/visit" element={<VisitPage />} />
          <Route path="/give" element={<GivePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
