import React from 'react'
import { Route } from 'react-router'
import { BrowserRouter, Routes } from 'react-router'
import Login from './feature/auth/pages/Login'
import Register from './feature/auth/pages/Register'

const AppRoutes = () => {
  return (
    <div>
        <BrowserRouter>
         <Routes>
            <Route path='/login' element={<Login/>}/>
            <Route path='/register' element={<Register/>}/>
         </Routes>
        
        
        </BrowserRouter>



    </div>
  )
}

export default AppRoutes