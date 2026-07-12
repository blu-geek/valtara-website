import { useLocation } from 'react-router-dom'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { useMeta } from '../hooks/useMeta'

export function NotFoundPage() {
  const { pathname } = useLocation()
  useMeta({
    title: 'Page Not Found | Valtara AI',
    robots: 'noindex, nofollow',
    canonicalPath: pathname,
  })

  return (
    <section className="flex min-h-[60vh] items-center py-32">
      <Container className="text-center">
        <h1 className="text-[45.28px] leading-[47.09px]">Page not found</h1>
        <p className="mt-4 text-black/70">
          The page you're looking for doesn't exist.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/" variant="primary">
            Back to valtara.ai
          </Button>
        </div>
      </Container>
    </section>
  )
}
