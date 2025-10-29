import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/$workspaceId/projects/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      Hello "/$workspaceId/projects/"!{' '}
      <Link from="/$workspaceId/projects" to="..">
        To Home
      </Link>
    </div>
  )
}
