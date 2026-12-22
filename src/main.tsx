import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { initI18n, loadEnglish, setLanguage, storedLanguage } from './i18n'

// English is already on screen (prerendered), so it is loaded before hydration; other languages only when chosen.
void loadEnglish().then((en) => {
  initI18n(en)
  const root = document.getElementById('root')!
  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  )
  if (root.hasChildNodes()) hydrateRoot(root, app)
  else createRoot(root).render(app)
  const stored = storedLanguage()
  // After hydration has committed, so the first client render matches the server markup.
  if (stored && stored !== 'en') requestAnimationFrame(() =>
      setTimeout(async () => {
        await setLanguage(stored, false)
        const target = location.hash && document.getElementById(location.hash.slice(1))
        if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }))
      }, 0),
    )
})
