// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import { Login } from './components/login/login.jsx'

import '../node_modules/bootstrap-icons/font/bootstrap-icons.css'
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js'
// import { DataBinding } from './components/dataBinding/data-binding.jsx'
// import { WeatherApp } from './components/Weather APP/weather.jsx'
// import { FakeStore } from './components/fakeStore/fakeStore.jsx'
// import { EventDemo } from './components/event-demo/eventDemo.jsx'
// import { MouseDemo } from './components/mouse-demo/mouseDemo.jsx'
import { KeyDemo } from './components/key-demo/key-demo.jsx'
import { MouseDown } from './components/mouse-down/mouse-down.jsx'

createRoot(document.getElementById('root')).render(
    <MouseDown />
)
{/* <KeyDemo /> */ }
{/* <MouseDemo /> */ }
{/* <EventDemo /> */ }
{/* <FakeStore /> */ }
{/* <WeatherApp /> */ }
{/* <DataBinding /> */ }
{/* <Login /> */ }
