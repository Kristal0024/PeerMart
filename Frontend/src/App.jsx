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
import { Toaster } from 'sonner'
import LocationDetector from '@/components/LocationDetector';
import ProductSkeleton from './components/ProductSkeleton'
import WishlistSkeleton from './components/WishlistSkeleton'
import ProfileSkeleton from './components/ProfileSkeleton'

const App = () => {
  return (
<>
<Toaster
  position="bottom-right"
  theme="dark"
  toastOptions={{
    style: {
      background: "#0D151E",
      color: "#F5F5F5",
      border: "1px solid #252F3A",
      borderRadius: "10px",
      fontSize: "14px",
    },
  }}
/>
<LocationDetector/>
<ScrollToTop/>
<Routes>
  <Route path='/' element={<Layout/>}>
<Route index element={<Home />} />
<Route path='product/:id' element={<ProductDetail/>}/>
<Route path='wishlist' element={<ProtectedRoute fallback={<WishlistSkeleton/>}><Wishlist/></ProtectedRoute>} />
<Route path='products' element={<Products/>} />
<Route path='products/:category/:subcategory?' element={<CategoryProducts/>} />
<Route path='sellitem' element={<ProtectedRoute><Sellitem/></ProtectedRoute>}/>
<Route path='profile' element={<ProtectedRoute fallback={<ProfileSkeleton/>}><Profile/></ProtectedRoute>}/>
</Route>
<Route path='login' element={<Login/>}/>
<Route path='signup' element={<Signup/>}/>
</Routes>
</>
  )
}

export default App
