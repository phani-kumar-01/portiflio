import { PROJECTS_DATA } from '@/config/projects'
import { ProjectCaseStudyView } from '@/components/ui/ProjectCaseStudyView'

export function AIExamDetailPage() {
  const project = PROJECTS_DATA.find(p => p.id === 'ai-exam')!
  return <ProjectCaseStudyView project={project} />
}
