// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import { Login } from './components/login/login.jsx'

import '../node_modules/bootstrap-icons/font/bootstrap-icons.css'
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js'
// import { DataBinding } from './components/dataBinding/data-binding.jsx'
import { WeatherApp } from './components/Weather APP/weather.jsx'

createRoot(document.getElementById('root')).render(
 
  <WeatherApp />
  
)
{/* <DataBinding /> */}
{/* <Login /> */}
