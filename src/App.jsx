import React from 'react'

import PrimarySearchAppBar from './Components/AppBar'
import { Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import About from './Components/About'

const App = () => {
  return (
    <div>
      <div>

        <PrimarySearchAppBar />
      </div>
      <div id='home' style={{ height: '90vh', textAlign: 'center' }}>
        <h1>Home Page</h1>
      </div>
      <div id='about'>
        <h1>About Page</h1>
      </div>
      <div id='contact'>
        <h1>Contact Page</h1>
      </div>
      <div id='product'>
        <h1>Product Page</h1>
      </div>





    </div>
  )
}

export default App
