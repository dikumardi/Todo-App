import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './pages/HeroSection'
import { Outlet, Route, Routes } from 'react-router-dom'
import CreateTask from './pages/CreateTask'
import ShowAllTask from './pages/ShowAllTask'
import Button from './components/Button'

const App = () => {
  return (
    <div>
    <Navbar/>
    
    <Routes>
    <Route path='/' element={<HeroSection/>}/>
    <Route path='/createtask' element={<CreateTask/>}/>
    <Route path='/showalltask' element={<ShowAllTask/>}/>
    </Routes>
    <Button/>
   
    </div>
  )
}

export default App