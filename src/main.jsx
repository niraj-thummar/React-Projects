import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Navbar from './Components/Navbar'
import './Components/Navbar.css'
import Body from './Components/Body'
import Footer from './Components/Footer'
import LayOut from './Components/LayOut'
import SignUp from './Components/SignUp'
import './Components/SignUp.css'
import ProductDetail from './Components/ProductDetail'
import Profile from './Components/Profile'
import Info from './Components/Info'
import PanInfo from './Components/PanInfo'
import Pluse from './Components/Pluse'
import Cart from './Components/Cart'
import { CartProvider } from './Components/CartContext'  // ✅ import

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>   {/* ✅ wrap everything with CartProvider */}
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<LayOut />}>
            <Route path='/' element={<Body />} />
            <Route path='signUp' element={<SignUp />} />
            <Route path='product/:id' element={<ProductDetail />} />
            <Route path='profile' element={<Profile />}>
              <Route path='' element={<Info/>}></Route>
              <Route path='info' element={<Info />} />
              <Route path='panInfo' element={<PanInfo/>}></Route>
            </Route>
            <Route path='pluse' element={<Pluse/>}></Route>
            <Route path='cart' element={<Cart/>}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  </StrictMode>,
)
