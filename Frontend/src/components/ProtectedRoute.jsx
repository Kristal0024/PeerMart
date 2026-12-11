import { useAuth } from '@/context/AuthContext'
import React from 'react'
import { Navigate } from 'react-router'

const ProtectedRoute = ({ children,fallback }) => {
  const { isLoggedIn, loading } = useAuth();

  // Wait until authentication check finishes
  if (loading) {
    return fallback
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
