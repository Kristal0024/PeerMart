import { useAuth } from '@/context/AuthContext'
import React from 'react'
import { Navigate } from 'react-router'

const ProtectedRoute = ({children}) => {
const{isLoggedIn}=useAuth()
if(!isLoggedIn){
return <Navigate to="/login" replace/>
}
return children
}

export default ProtectedRoute
