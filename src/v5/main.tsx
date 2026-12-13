import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque'

// The 3D lab is the site; ?view=text is the same content as a plain page.
const text = new URLSearchParams(location.search).get('view') === 'text'

async function start() {
  const [{ default: App }] = await Promise.all(text ? [import('../reel/App'), import('../reel/reel.css'), import('@fontsource-variable/archivo/wdth.css')] : [import('./App'), import('./v5.css')])
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

void start()
