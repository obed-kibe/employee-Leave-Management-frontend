import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import React from "react";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

import EmployeeDashboard from "./pages/EmployeeDashboard";
import ApplyLeave from "./pages/ApplyLeave";
import LeaveHistory from "./pages/LeaveHistory";

import ManagerDashboard from "./pages/ManagerDashboard";
import AdminDashboard from "./pages/AdminDashboard";

const RedirectIfAuthenticated = ({ children }: { children: React.ReactNode }
) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) return children;

  if (user.role === "Employee") return <Navigate to="/dashboard" replace />;
  if (user.role === "Manager") return <Navigate to="/manager/dashboard" replace />;
  if (user.role === "Admin") return <Navigate to="/admin/dashboard" replace />;

  return children;
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={
            <RedirectIfAuthenticated>
              <LoginPage />
            </RedirectIfAuthenticated>
          }
        />

        <Route
          path="/register"
          element={
            <RedirectIfAuthenticated>
              <RegisterPage />
            </RedirectIfAuthenticated>
          }
        />

        <Route
          element={<ProtectedRoute allowedRoles={["Admin", "Manager", "Employee"]} />}
        >
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<EmployeeDashboard />} />
            <Route path="/apply-leave" element={<ApplyLeave />} />
            <Route path="/leave-history" element={<LeaveHistory />} />
          </Route>
        </Route>

        <Route
          element={<ProtectedRoute allowedRoles={["Manager", "Admin"]} />}
        >
          <Route element={<Layout />}>
            <Route path="/manager/dashboard" element={<ManagerDashboard />} />
          </Route>
        </Route>

        <Route
          element={<ProtectedRoute allowedRoles={["Admin"]} />}
        >
          <Route element={<Layout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}
