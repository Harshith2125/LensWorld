import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter , Routes , Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import './Components/Navbar.css'
import Home from './Components/Home'
import About from './Components/About'
import Products from './Components/Products'
import Contacts from './Components/Contacts'
import Error from './Components/Error'
import Footer from './Components/Footer'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './Components/about.css'
import './Components/contacts.css'
import DisplayProducts from './Components/DisplayProducts'
import './Components/displayProducts.css'
import './Components/products.css'
import Cart from './Components/Cart'
import Fallback from './Components/Fallback'
import {ErrorBoundary} from 'react-error-boundary'

function App() {
  const[cart,setCart]=useState(()=>{
    return localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : []
  })
  useEffect(()=>{
    localStorage.setItem('cart',JSON.stringify(cart))
  },[cart])
  return (
    <>  
     <BrowserRouter>
     <Navbar cart={cart}></Navbar>
     <Routes>

      <Route path="/home" element={<Home> </Home>}>  </Route>
      <Route path="/" element={<Home></Home>}></Route>
      <Route path="/about" element={<About></About>}>  </Route>
     <Route path="/products" element={<Products />}>
    <Route index element={<ErrorBoundary fallback={<Fallback></Fallback>}><DisplayProducts cart={cart} setCart={setCart}/></ErrorBoundary>} />
    <Route path=":categoryname" element={
      <ErrorBoundary fallback={<Fallback></Fallback>}>
        <DisplayProducts  cart={cart} setCart={setCart}/>
      </ErrorBoundary>
    } />
</Route>
      <Route path="/contacts" element={<Contacts></Contacts>}>  </Route>
      <Route path="/cart" element={<Cart cart={cart} setCart={setCart}/>}/>
      <Route path="*" element ={<Error></Error>}></Route>

      
     </Routes>

     <Footer></Footer>
     
     </BrowserRouter>
    </>
  )
}

export default App
