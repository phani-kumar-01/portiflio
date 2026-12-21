import { HashRouter, Routes, Route, useParams, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from '@/context/AppContext'
import { useLenis } from '@/hooks/useLenis'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { Loader } from '@/components/ui/Loader'
import { Navigation } from '@/components/ui/Navigation'
import { ProjectCaseStudyView } from '@/components/ui/ProjectCaseStudyView'
import { PROJECTS_DATA } from '@/config/projects'
import { HomeSection } from '@/sections/Home'
import { ProjectsSection } from '@/sections/Projects'
import { AboutSection } from '@/sections/About'
import { SkillsSection } from '@/sections/Skills'
import { JourneySection } from '@/sections/Journey'
import { BeyondSection } from '@/sections/Beyond'
import { ContactSection } from '@/sections/Contact'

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
          <BeyondSection />
          <ContactSection />
        </main>
      </div>
    </>
  )
}

function ProjectRoutePage() {
  const { id } = useParams<{ id: string }>()
  const project = PROJECTS_DATA.find((p) => p.id === id)

  if (!project) {
    return <Navigate to="/" replace />
  }

  return (
    <>
      <CustomCursor />
      <Navigation />
      <ProjectCaseStudyView project={project} />
    </>
  )
}

function AppInner() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<PortfolioLayout />} />
        <Route path="/projects/:id" element={<ProjectRoutePage />} />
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
