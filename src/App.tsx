import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AdminLayout } from '@/components/admin/AdminLayout'
import { DesktopDeviceFrame } from '@/components/layout/DesktopDeviceFrame'
import { Layout } from '@/components/layout/Layout'
import { OnboardingScreen } from '@/components/onboarding/OnboardingScreen'
import { RoleSelectScreen } from '@/components/onboarding/RoleSelectScreen'
import { SplashScreen } from '@/components/onboarding/SplashScreen'
import { AboutPage } from '@/pages/AboutPage'
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage'
import { AdminDonationsPage } from '@/pages/admin/AdminDonationsPage'
import { AdminEventsPage } from '@/pages/admin/AdminEventsPage'
import { AdminMembersPage } from '@/pages/admin/AdminMembersPage'
import { AdminMorePage } from '@/pages/admin/AdminMorePage'
import { AdminPrayersPage } from '@/pages/admin/AdminPrayersPage'
import { AdminReportsPage } from '@/pages/admin/AdminReportsPage'
import { AdminSermonsPage } from '@/pages/admin/AdminSermonsPage'
import { EventsPage } from '@/pages/EventsPage'
import { GalleryPage } from '@/pages/GalleryPage'
import { GivePage } from '@/pages/GivePage'
import { HomePage } from '@/pages/HomePage'
import { ProfilePage } from '@/pages/ProfilePage'
import { ServiceDetailPage } from '@/pages/ServiceDetailPage'
import { ServicesPage } from '@/pages/ServicesPage'
import { VisitPage } from '@/pages/VisitPage'

type IntroStage = 'splash' | 'onboarding' | 'role' | 'app'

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
    setStage('role')
  }

  const handleRoleSelect = (role: 'user' | 'admin') => {
    const targetPath = role === 'admin' ? '/admin' : '/'
    if (window.location.pathname !== targetPath) {
      window.history.replaceState(null, '', targetPath)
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

  if (stage === 'role') {
    return (
      <DesktopDeviceFrame>
        <RoleSelectScreen onSelectRole={handleRoleSelect} />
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
        </Route>

        {/* Church Admin Panel Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="prayers" element={<AdminPrayersPage />} />
          <Route path="donations" element={<AdminDonationsPage />} />
          <Route path="events" element={<AdminEventsPage />} />
          <Route path="sermons" element={<AdminSermonsPage />} />
          <Route path="members" element={<AdminMembersPage />} />
          <Route path="reports" element={<AdminReportsPage />} />
          <Route path="more" element={<AdminMorePage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
