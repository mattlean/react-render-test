import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.tsx'
// import App from './AppBasicRender'
// import App from './AppBasicContextRenderA'
// import App from './AppBasicContextRenderB'
import App from './AppBasicContextRenderC'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
