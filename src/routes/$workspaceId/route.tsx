import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/$workspaceId')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      Hello "/$workspaceId"! <Outlet />
    </div>
  )
}
