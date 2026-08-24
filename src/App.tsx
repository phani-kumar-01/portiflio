import { lazy, Suspense } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { AppProvider, useApp } from '@/context/AppContext'
import { useLenis } from '@/hooks/useLenis'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { Loader } from '@/components/ui/Loader'
import { Navigation } from '@/components/ui/Navigation'
import { HomeSection } from '@/sections/Home'
import { ProjectsSection } from '@/sections/Projects'
import { AboutSection } from '@/sections/About'
import { SkillsSection } from '@/sections/Skills'
import { JourneySection } from '@/sections/Journey'
import { ExperimentsSection } from '@/sections/Experiments'
import { BeyondSection } from '@/sections/Beyond'
import { GithubCodeSection } from '@/sections/GithubCode'
import { ContactSection } from '@/sections/Contact'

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

function PageFallback() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--paper)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{
        width: 64, height: 64,
        border: '2px solid var(--ink)',
        boxShadow: '4px 4px 0px var(--ink)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: '3px',
        background: 'var(--white)',
        fontFamily: 'var(--font-sketch)',
        fontSize: '24px',
        fontWeight: 700,
        color: 'var(--ink)',
      }}>
        PH
      </div>
    </div>
  )
}

function PortfolioLayout() {
  const { loadingComplete } = useApp()
  useLenis()

  return (
    <>
      <CustomCursor />
      {!loadingComplete && <Loader />}
      <div style={{ opacity: loadingComplete ? 1 : 0, transition: 'opacity 0.6s ease' }}>
        <Navigation />
        <main>
          <HomeSection />
          <ProjectsSection />
          <AboutSection />
          <SkillsSection />
          <JourneySection />
          <ExperimentsSection />
          <BeyondSection />
          <GithubCodeSection />
          <ContactSection />
        </main>
      </div>
    </>
  )
}

function ProjectPageLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CustomCursor />
      <Navigation />
      <Suspense fallback={<PageFallback />}>
        {children}
      </Suspense>
    </>
  )
}

function AppInner() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<PortfolioLayout />} />
        <Route path="/projects/vaani" element={<ProjectPageLayout><VAINIDetailPage /></ProjectPageLayout>} />
        <Route path="/projects/ai-exam" element={<ProjectPageLayout><AIExamDetailPage /></ProjectPageLayout>} />
        <Route path="/projects/clipvault" element={<ProjectPageLayout><ClipVaultDetailPage /></ProjectPageLayout>} />
        <Route path="/projects/complaint-system" element={<ProjectPageLayout><ComplaintSystemDetailPage /></ProjectPageLayout>} />
        <Route path="/projects/expense-tracker" element={<ProjectPageLayout><ExpenseTrackerDetailPage /></ProjectPageLayout>} />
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
