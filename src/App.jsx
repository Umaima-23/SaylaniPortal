import React from 'react'
import Signup from './components/Signup'
import Login from './components/Login'
import {Routes,Route} from 'react-router-dom'
import Dashboard from './components/Dashboard'
import ReportLost from './components/ReportLost'
import 'react-toastify/dist/ReactToastify.css';
import SubComplaint from './components/SubComplaint'
import Event from './components/Event'
import RegForm from './components/RegForm'



const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path='/Login' element={<Login />}/>
        <Route path='/Dashboard' element={<Dashboard />}/>
        <Route path='/ReportLost' element={<ReportLost />}/>
        <Route path='/SubComplaint' element={<SubComplaint />}/>
        <Route path='/Event' element={<Event />}/>
        <Route path='/RegForm' element={<RegForm />}/>





      </Routes>

    </div>
  )
}

export default App