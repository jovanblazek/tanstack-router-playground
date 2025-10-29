import { Link, createFileRoute } from '@tanstack/react-router'
import HomePage from '@/components/HomePage'

export const Route = createFileRoute('/$workspaceId/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <HomePage />
      <Link from="/$workspaceId" to="./projects">
        To Projects
      </Link>
    </>
  )
}
