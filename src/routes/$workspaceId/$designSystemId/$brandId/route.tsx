import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/$workspaceId/$designSystemId/$brandId')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      Hello "/$workspaceId/$designSystemId/$brandId"! <Outlet />
    </div>
  )
}
