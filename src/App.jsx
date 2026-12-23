import React from 'react'

import Home from './pages/Home'
import Footer from './components/Footer'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <>
      <Navbar />
        <Home />
      <Footer />
    </>
  )
}

export default App