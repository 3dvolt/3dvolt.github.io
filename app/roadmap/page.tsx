import type { Metadata } from 'next'
import { ProjectsPage } from '@/components/projects-page'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Devices, platforms and AI products built by Diego V. since 2018.',
}

export default function Page() {
  return <ProjectsPage />
}
