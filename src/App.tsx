import { Suspense, lazy, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { WhatsAppButton } from './components/ui/WhatsAppButton'
import { PageTransition } from './components/ui/PageTransition'
import Home from './pages/Home'

const About = lazy(() => import('./pages/About'))
const Hall = lazy(() => import('./pages/Hall'))
const Farmhouse = lazy(() => import('./pages/Farmhouse'))
const Villa = lazy(() => import('./pages/Villa'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const Contact = lazy(() => import('./pages/Contact'))
const Legal = lazy(() => import('./pages/Legal'))
const NotFound = lazy(() => import('./pages/NotFound'))

/** Scroll to top on navigation, or to the #anchor when one is present. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-gold focus:px-4 focus:py-2 focus:text-emerald">
        Skip to content
      </a>
      <ScrollManager />
      <Navbar />
      <PageTransition key={pathname}>
        <Suspense fallback={<div className="min-h-screen bg-emerald" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/properties/hall" element={<Hall />} />
            <Route path="/properties/farmhouse" element={<Farmhouse />} />
            <Route path="/properties/ecr-villa" element={<Villa />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Legal page="privacy" />} />
            <Route path="/terms" element={<Legal page="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </PageTransition>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
