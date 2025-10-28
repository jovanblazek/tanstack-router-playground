import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/$workspaceId/$designSystemId/$brandId/tokens/',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Tokens page</div>
}
