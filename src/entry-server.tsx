import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import './index.css'
import App from './App.tsx'

export { allRoutes, routeMeta, SITE } from '@/lib/meta'

/** Server entry — used only by the prerender build (scripts/prerender.mts). */
export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
}
