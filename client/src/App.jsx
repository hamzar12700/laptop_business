import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Orders from './page/Orders'
import Signup from './page/Signup'
import Product from './page/Product'

const App = () => {

  
  return (
    <div className='h-screen w-screen flex flex-col justify-center items-center'>
      {/* <h1>kndf</h1> */}
     <Routes>
      <Route path='/' element={<Product />}  />      
      <Route path='/orders' element={<Orders/>}  />      
      <Route path='/signup' element={<Signup/>}  />      
      </Routes>
    </div>
  )
}

export default App