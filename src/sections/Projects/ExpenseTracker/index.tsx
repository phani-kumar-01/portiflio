import { PROJECTS_DATA } from '@/config/projects'
import { ProjectCaseStudyView } from '@/components/ui/ProjectCaseStudyView'

export function ExpenseTrackerDetailPage() {
  const project = PROJECTS_DATA.find(p => p.id === 'expense-tracker')!
  return <ProjectCaseStudyView project={project} />
}
