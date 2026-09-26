import React from 'react'
import Layout from './Layout'
import {Routes,Route} from 'react-router'
import Home from "./pages/Home"
import Login from './pages/Login'
import Signup from './pages/Signup'
import ProductDetail from './pages/ProductDetail'
import Wishlist from './pages/Wishlist'
import Products from './pages/Products'
import CategoryProducts from './pages/CategoryProducts'
import ScrollToTop from './components/ScrollToTop'
import Sellitem from './pages/Sellitem'
import ProtectedRoute from './components/ProtectedRoute'
import Profile from './pages/Profile'

const App = () => {
  return (
<>
<ScrollToTop/>
<Routes>
  <Route path='/' element={<Layout/>}>
<Route index element={<Home />} />
<Route path='product/:id' element={<ProductDetail/>}/>
<Route path='wishlist' element={<ProtectedRoute><Wishlist/></ProtectedRoute>} />
<Route path='products' element={<Products/>} />
<Route path='products/:category/:subcategory?' element={<CategoryProducts/>} />
<Route path='sellitem' element={<ProtectedRoute><Sellitem/></ProtectedRoute>}/>
<Route path='profile' element={<ProtectedRoute><Profile/></ProtectedRoute>}/>
</Route>
<Route path='login' element={<Login/>}/>
<Route path='signup' element={<Signup/>}/>
</Routes>
</>
  )
}

export default App
