import React from 'react'
import Navbar from './Navbar'
import { Outlet} from "react-router-dom"
import Footer from './Footer'

function LayOut() {
  return (
    <div>
       <Navbar/>
       <br /> <br /> <br />
       <Outlet/>
       <Footer/>
    </div>
  )
}

export default LayOut
