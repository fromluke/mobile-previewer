import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Previewer } from '../Previewer'
import { DemoContent } from './DemoContent'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Previewer client="Clean Simple Eats" title="PDP Optimizations • Rd 1">
      <DemoContent />
    </Previewer>
  </StrictMode>,
)
