import { renderToString } from 'react-dom/server'
import App from './App'
import { initI18n } from './i18n'
import en from './i18n/locales/en.json'

export function render(): string {
  initI18n(en)
  return renderToString(<App />)
}
