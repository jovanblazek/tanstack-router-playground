import { useParams } from '@tanstack/react-router'

interface HomePageProps {
  designSystemId?: string
  brandId?: string
}

export default function HomePage({ designSystemId, brandId }: HomePageProps) {
  const { workspaceId } = useParams({
    from: '/$workspaceId',
  })

  return (
    <div>
      Home page {workspaceId} {designSystemId} {brandId}
    </div>
  )
}
