import { lazy, Suspense } from 'react'
import { Loader } from './components/sections/Loader'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { Navbar } from './components/layout/Navbar'
import { Cursor } from './components/layout/Cursor'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Footer } from './components/layout/Footer'

const Gallery = lazy(() => import('./components/sections/Gallery').then(m => ({ default: m.Gallery })))
const FeaturedWork = lazy(() => import('./components/sections/FeaturedWork').then(m => ({ default: m.FeaturedWork })))
const Contact = lazy(() => import('./components/sections/Contact').then(m => ({ default: m.Contact })))

function App() {
  return (
    <>
      <Loader />
      <ScrollProgress />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Suspense fallback={null}>
          <Gallery />
          <FeaturedWork />
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

export default App
