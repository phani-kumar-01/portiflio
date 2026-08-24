import { PROJECTS_DATA } from '@/config/projects'
import { ProjectCaseStudyView } from '@/components/ui/ProjectCaseStudyView'

export function ClipVaultDetailPage() {
  const project = PROJECTS_DATA.find(p => p.id === 'clipvault')!
  return <ProjectCaseStudyView project={project} />
}
