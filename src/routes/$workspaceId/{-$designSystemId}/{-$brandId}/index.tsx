import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/$workspaceId/{-$designSystemId}/{-$brandId}/',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Home page</div>
}
