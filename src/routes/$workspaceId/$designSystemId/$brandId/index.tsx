import { Link, createFileRoute } from '@tanstack/react-router'
import HomePage from '../../../../components/HomePage'

export const Route = createFileRoute('/$workspaceId/$designSystemId/$brandId/')(
  {
    component: RouteComponent,
  },
)

function RouteComponent() {
  const { designSystemId, brandId } = Route.useParams()
  return (
    <>
      <HomePage designSystemId={designSystemId} brandId={brandId} />
      <Link from="/$workspaceId/$designSystemId/$brandId" to="./tokens">
        To Tokens
      </Link>
      <Link from="/$workspaceId/$designSystemId/$brandId" to="../../projects">
        To Projects
      </Link>
    </>
  )
}
