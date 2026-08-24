import { PROJECTS_DATA } from '@/config/projects'
import { ProjectCaseStudyView } from '@/components/ui/ProjectCaseStudyView'

export function VAINIDetailPage() {
  const project = PROJECTS_DATA.find(p => p.id === 'vaani')!
  return <ProjectCaseStudyView project={project} />
}
