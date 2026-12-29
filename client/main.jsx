import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './enhancements.css'
import './admin.css'
import './site.css'
import './design-polish.css'
import './theme.css'
import './lume.css'
import App from './App.jsx'
import './layout.css'
import { loadRemoteProducts } from './data/products'
import { API } from './lib/store'

loadRemoteProducts(API).then(() => createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
))
