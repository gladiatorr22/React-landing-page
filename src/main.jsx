import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Layout from './layout.jsx'
import Home from './pages/Home.jsx'
import OurStory from './pages/OurStory.jsx'
import Contact from './pages/Contact.jsx'
import Products from './pages/Products.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Cart from './pages/Cart.jsx'
import Login from './pages/Login.jsx'

import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />} >
      <Route path='' element={<Home />} />
      <Route path='products/' element={<Products />} />
      <Route path='products/:productId' element={<ProductDetail />} />
      <Route path='cart/' element={<Cart />} />
      <Route path='login/' element={<Login />} />
      <Route path='our-story/' element={<OurStory />} />
      <Route path='contact/' element={<Contact />} />
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
