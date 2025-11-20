// src/components/ProtectedRoute.tsx

import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../AuthContext";
import type { Role } from "../types.d.ts";

interface ProtectedRouteProps {
  allowedRoles: Role[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles }) => {
  const { isAuthenticated, user } = useAuth();

  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  
  if (user && !allowedRoles.includes(user.role)) {    
    switch (user.role) {
      case "Employee":
        return <Navigate to="/dashboard" replace />;
      case "Manager":
        return <Navigate to="/manager/dashboard" replace />;
      case "Admin":
        return <Navigate to="/admin/dashboard" replace />;
      default:
        return <Navigate to="/login" replace />;
    }
  }
  
  return <Outlet />;
};

export default ProtectedRoute;
