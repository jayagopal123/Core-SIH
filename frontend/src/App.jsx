import { useState } from 'react'

import './App.css'
import Home from "./Home.jsx"
import Dashboard from "./Dashboard.jsx"
import Optimization from "./Optimization.jsx"
import PerformanceAnalyticsHub from "./PerformanceAnalyticsHub.jsx"
import AboutPage from "./AboutPage.jsx"


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Home></Home>
      <Dashboard></Dashboard>
      <Optimization></Optimization>
      <PerformanceAnalyticsHub></PerformanceAnalyticsHub>
      <AboutPage></AboutPage>
    </>
  )
}

export default App
