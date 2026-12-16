// Ordre des styles et scripts identique à angular.json :
//   bootstrap.min.css, bootstrap-icons.css, styles.css, keyboard.css, puis bootstrap.bundle.js
// (jQuery, bootstrap-select et sweetalert : sweetalert est importé là où il est utilisé).
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './styles/global.css'
import './styles/keyboard.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import './i18n'
import App from './App.jsx'

// Le point de montage est <app-root> (comme l'Angular), créé par index.html.
createRoot(document.querySelector('app-root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
