import './App.css'

// ------important imports------
import { Route, Routes } from 'react-router-dom'
import Dashboard from './pages/page1_Dashboard/Dashboard'
import MyCourses from './pages/page2_MyCourses/MyCourses'
import Layout from './components/Layout/Layout'
import Tasks from './pages/page3_Tasks/Tasks'
import Calender from './pages/page4_Calender/Calender'
import Analytics from './pages/page5_Analytics/Analytics'
function App() {


  return (
    <Routes>

      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route element={<Dashboard />} path='dashboard' />
        <Route element={<MyCourses />} path='courses' />
        <Route element={<Tasks />} path='tasks'/>
        <Route element={<Calender />} path='calendar' />
        <Route element={<Analytics />} path='analytics' />
      </Route>
    </Routes>
  )
}

export default App
