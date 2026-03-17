import type { Metadata } from 'next'
import ProjectsClient from './ProjectsClient'

export const metadata: Metadata = {
  title: 'Projects — Troydon Luicien',
  description: 'A showcase of projects built by Troydon Luicien across cloud, mobile, web, and automation.',
}

export default function ProjectsPage() {
  return <ProjectsClient />
}
