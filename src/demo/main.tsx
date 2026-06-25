import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Previewer } from '../Previewer'

// The base preview renders an empty white screen — consumers supply real
// prototype content as children. To poke at the shell with placeholder
// content during dev, wrap a child here.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Previewer />
  </StrictMode>,
)
