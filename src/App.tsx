import { lazy, Suspense } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from '@/context/AppContext'
import { useLenis } from '@/hooks/useLenis'
import { Navigation } from '@/components/ui/Navigation'
import { HomeSection } from '@/sections/Home'
import { ProjectsSection } from '@/sections/Projects'
import { AboutSection } from '@/sections/About'
import { SkillsSection } from '@/sections/Skills'
import { JourneySection } from '@/sections/Journey'
import { BeyondSection } from '@/sections/Beyond'
import { ContactSection } from '@/sections/Contact'

// Project detail pages — lazy loaded
const VAINIDetailPage = lazy(() =>
  import('@/sections/Projects/VAANI').then(m => ({ default: m.VAINIDetailPage }))
)
const AIExamDetailPage = lazy(() =>
  import('@/sections/Projects/AIExam').then(m => ({ default: m.AIExamDetailPage }))
)
const ClipVaultDetailPage = lazy(() =>
  import('@/sections/Projects/ClipVault').then(m => ({ default: m.ClipVaultDetailPage }))
)
const ComplaintSystemDetailPage = lazy(() =>
  import('@/sections/Projects/ComplaintSystem').then(m => ({ default: m.ComplaintSystemDetailPage }))
)
const ExpenseTrackerDetailPage = lazy(() =>
  import('@/sections/Projects/ExpenseTracker').then(m => ({ default: m.ExpenseTrackerDetailPage }))
)

// Page-level loading fallback
function PageFallback() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg-main)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            fontSize: '24px',
            fontWeight: 700,
            color: 'var(--text-primary)',
            letterSpacing: '-0.02em',
          }}
        >
          PHANI<span style={{ color: 'var(--accent)' }}>.</span>
        </div>
      </div>
    </div>
  )
}

// Main one-page portfolio layout
function PortfolioLayout() {
  useLenis()

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-main)' }}>
      <Navigation />
      <main>
        <HomeSection />
        <ProjectsSection />
        <AboutSection />
        <SkillsSection />
        <JourneySection />
        <BeyondSection />
        <ContactSection />
      </main>
    </div>
  )
}

// Project detail page wrapper
function ProjectPageLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageFallback />}>{children}</Suspense>
}

function AppInner() {
  return (
    <HashRouter>
      <Routes>
        {/* Main portfolio */}
        <Route path="/" element={<PortfolioLayout />} />

        {/* Project detail pages */}
        <Route
          path="/projects/vaani"
          element={
            <ProjectPageLayout>
              <VAINIDetailPage />
            </ProjectPageLayout>
          }
        />
        <Route
          path="/projects/ai-exam"
          element={
            <ProjectPageLayout>
              <AIExamDetailPage />
            </ProjectPageLayout>
          }
        />
        <Route
          path="/projects/clipvault"
          element={
            <ProjectPageLayout>
              <ClipVaultDetailPage />
            </ProjectPageLayout>
          }
        />
        <Route
          path="/projects/complaint-system"
          element={
            <ProjectPageLayout>
              <ComplaintSystemDetailPage />
            </ProjectPageLayout>
          }
        />
        <Route
          path="/projects/expense-tracker"
          element={
            <ProjectPageLayout>
              <ExpenseTrackerDetailPage />
            </ProjectPageLayout>
          }
        />

        {/* Catch-all */}
        <Route path="*" element={<PortfolioLayout />} />
      </Routes>
    </HashRouter>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  )
}
