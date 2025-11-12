import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Registration from './Pages/Registration/Registration'
import Login from './Pages/Login/Login'
import Home from './Pages/Home/Home'
import Err from './Pages/ErrFolder/Err'


function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Registration/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='*' element={<Err/>}/>
      </Routes>
    </>
  )
}

export default App