import React from 'react'
import Layout from './Layout'
import {Routes,Route} from 'react-router'
import Home from "./pages/Home"
import Login from './pages/Login'




const App = () => {
  return (
<Routes>
  <Route path='/' element={<Layout/>}>
<Route index element={<Home />} />
</Route>
<Route path='login' element={<Login/>}/>
</Routes>
  )
}

export default App
