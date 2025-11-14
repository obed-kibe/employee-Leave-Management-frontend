// src/App.tsx - DEFINITIVE VERSION

import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Public Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage'; 

// Components
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Dashboard Pages
import EmployeeDashboard from './pages/EmployeeDashboard';
import ManagerDashboard from './pages/ManagerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import LeaveHistory from './pages/LeaveHistory';
import ApplyLeave from './pages/ApplyLeave';


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. PUBLIC ROUTES (Accessible to everyone) */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* 2. PROTECTED ROUTES: Layout and Security Wrapper */}
        <Route element={<ProtectedRoute allowedRoles={['Admin', 'Manager', 'Employee']} />}>
          <Route element={<Layout />}>
            {/* Routes available to all logged-in users who pass ProtectedRoute */}
            <Route index element={<EmployeeDashboard />} /> 
            <Route path="/apply-leave" element={<ApplyLeave />} />
            <Route path="/history" element={<LeaveHistory />} />
            
            {/* Manager Dashboard - Protected within the Layout */}
            <Route path="/manager-dashboard" element={
              <ProtectedRoute allowedRoles={['Admin', 'Manager']}>
                <ManagerDashboard />
              </ProtectedRoute>
            } />
            
            {/* Admin Dashboard - Protected within the Layout */}
            <Route path="/admin-dashboard" element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />

          </Route>
        </Route>

        {/* 3. 404/Not Found Page */}
        <Route path="*" element={<div className="p-8 text-center text-xl">404 - Page Not Found</div>} /> 
      </Routes>
    </BrowserRouter>
  );
};

export default App;