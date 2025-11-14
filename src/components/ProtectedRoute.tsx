// src/components/ProtectedRoute.tsx - FINAL VERSION

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../AuthContext'; 
import type { Role } from '../types.d.ts'; // Explicitly import Role

interface ProtectedRouteProps {
  allowedRoles: Role[]; // Use the imported Role type
  children?: React.ReactNode; 
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles, children }) => {
  const { isAuthenticated, user } = useAuth();

  // 1. Check if the user is authenticated (logged in)
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // 2. Check if the user has one of the allowed roles
  // This now works because we fixed the tsconfig lib property!
  if (user && allowedRoles.includes(user.role)) { 
    // If children are provided (for Admin/Manager routes), render them.
    // Otherwise, render the Outlet (for the main nested routes).
    return children ? <>{children}</> : <Outlet />;
  }

  // 3. If authenticated but role is not allowed 
  return <Navigate to="/" replace />; 
};

export default ProtectedRoute;