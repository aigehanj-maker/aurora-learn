import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { StudioProvider, useStudio } from '@/context/StudioContext'
import { AuthProvider, useAuth } from '@/auth/AuthContext'
import { AccountPage } from '@/pages/AccountPage'
import { AdminDashboardPage } from '@/pages/AdminDashboardPage'
import { StudentPortalPage } from '@/pages/StudentPortalPage'
import { AuroraBackground } from '@/components/shared/AuroraBackground'
import { AppShell } from '@/components/layout/AppShell'
import { HomeDashboardPage } from '@/pages/HomeDashboardPage'
import { MyLessonsPage } from '@/pages/MyLessonsPage'
import { AIClassroomPage } from '@/pages/AIClassroomPage'
import { SmartWhiteboardPage } from '@/pages/SmartWhiteboardPage'
import { KnowledgeLibraryPage } from '@/pages/KnowledgeLibraryPage'
import { VisualLearningStudioPage } from '@/pages/VisualLearningStudioPage'
import { ShortNotesPage } from '@/pages/ShortNotesPage'
import { FlashcardsPage } from '@/pages/FlashcardsPage'
import { PracticeCenterPage } from '@/pages/PracticeCenterPage'
import { ExaminationsPage } from '@/pages/ExaminationsPage'
import { LearningProgressPage } from '@/pages/LearningProgressPage'
import { ContentStudioPage } from '@/pages/ContentStudioPage'
import { AISettingsPage } from '@/pages/AISettingsPage'
import { AppSettingsPage } from '@/pages/AppSettingsPage'

function PageRouter() {
  const { activePage, isReducedMotion } = useStudio()
  const { configured, profile } = useAuth()
  const isStudent = configured && profile?.role === 'student'
  const isAdmin = configured && profile?.role === 'admin'

  const renderPage = () => {
    if (isStudent && (activePage === 'home' || activePage === 'lessons' || activePage === 'student' || activePage === 'admin' || activePage === 'content-studio' || activePage === 'ai-settings')) return <StudentPortalPage />
    if (isAdmin && (activePage === 'home' || activePage === 'admin')) return <AdminDashboardPage />
    if (configured && activePage === 'student') return <StudentPortalPage />
    switch (activePage) {
      case 'home':
        return <HomeDashboardPage />
      case 'lessons':
        return <MyLessonsPage />
      case 'classroom':
        return <AIClassroomPage />
      case 'whiteboard':
        return <SmartWhiteboardPage />
      case 'library':
        return <KnowledgeLibraryPage />
      case 'visual-studio':
        return <VisualLearningStudioPage />
      case 'notes':
        return <ShortNotesPage />
      case 'flashcards':
        return <FlashcardsPage />
      case 'practice':
        return <PracticeCenterPage />
      case 'exams':
        return <ExaminationsPage />
      case 'progress':
        return <LearningProgressPage />
      case 'content-studio':
        return <ContentStudioPage />
      case 'ai-settings':
        return <AISettingsPage />
      case 'app-settings':
        return <AppSettingsPage />
      default:
        return <HomeDashboardPage />
    }
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activePage}
        initial={isReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={isReducedMotion ? undefined : { opacity: 0, y: -8 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
      >
        {renderPage()}
      </motion.div>
    </AnimatePresence>
  )
}

function StudioAppInner() {
  const { isReducedMotion } = useStudio()

  return (
    <MotionConfig reducedMotion={isReducedMotion ? 'always' : 'user'}>
      <AuroraBackground />
      <AppShell>
        <PageRouter />
      </AppShell>
    </MotionConfig>
  )
}

function AuthGate() {
  const { configured, loading, profile } = useAuth()
  if (configured && loading) return <div role="status" className="min-h-screen flex items-center justify-center p-6 text-center">Checking your account…</div>
  if (configured && !profile) return <><AuroraBackground /><AccountPage /></>
  return <StudioAppInner />
}

export function App() {
  return (
    <AuthProvider>
      <StudioProvider>
        <AuthGate />
      </StudioProvider>
    </AuthProvider>
  )
}

export default App
