import { useSeo } from '../hooks/useSeo'
import { PageHero } from '../components/ui/PageHero'
import { LinkButton } from '../components/ui/Button'

export default function NotFound() {
  useSeo('Page not found', 'The page you are looking for could not be found.', '/404')
  return (
    <PageHero
      eyebrow="Error 404"
      title="This page has wandered off."
      text="The page you were looking for doesn’t exist or has moved."
      actions={
        <>
          <LinkButton to="/" arrow>Back to Home</LinkButton>
          <LinkButton to="/contact" variant="outline">Contact Us</LinkButton>
        </>
      }
    />
  )
}
