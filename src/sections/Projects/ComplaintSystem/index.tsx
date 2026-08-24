import { PROJECTS_DATA } from '@/config/projects'
import { ProjectCaseStudyView } from '@/components/ui/ProjectCaseStudyView'

export function ComplaintSystemDetailPage() {
  const project = PROJECTS_DATA.find(p => p.id === 'complaint-system')!
  return <ProjectCaseStudyView project={project} />
}
