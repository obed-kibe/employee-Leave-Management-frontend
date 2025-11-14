// src/components/Layout.tsx - FINAL VERSION

import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import type { User } from '../types.d.ts'; // Ensure User is imported for type safety

const NavigationLinks = () => {
    const { user, logout } = useAuth();
    
    if (!user) return null; 

    return (
      <ul className="menu bg-base-200 w-full rounded-box">
        {/* Employee & All Users Links */}
        <div className="menu-title mt-2">Employee Tools</div>
        <li><Link to="/">📊 Dashboard</Link></li>
        <li><Link to="/apply-leave">📝 Apply Leave</Link></li>
        <li><Link to="/history">📜 Leave History</Link></li>

        {/* Manager Specific Links */}
        {(user.role === 'Manager' || user.role === 'Admin') && (
          <>
            <div className="menu-title mt-4">Management</div>
            <li><Link to="/manager-dashboard">👀 Pending Requests</Link></li>
          </>
        )}

        {/* Admin Specific Links */}
        {user.role === 'Admin' && (
          <>
            <div className="menu-title mt-4">Admin Controls</div>
            <li><Link to="/admin-dashboard">🧑‍💻 User Management</Link></li>
          </>
        )}

        {/* Logout */}
        <li className="mt-8">
          <button className="btn btn-error text-white" onClick={logout}>🚪 Logout</button>
        </li>
      </ul>
    );
};

const Layout: React.FC = () => {
    const { user } = useAuth();
    
    return (
      // FINAL STYLING FIX: data-theme is crucial for Daisy UI to render
      <div data-theme="corporate" className="flex min-h-screen"> 
        {/* 1. Sidebar */}
        <aside className="w-64 bg-base-200 p-4 shadow-xl flex flex-col">
          <h2 className="text-2xl font-extrabold mb-6 text-primary">ELMS</h2>
          <div className="flex-grow overflow-y-auto">
            <NavigationLinks />
          </div>
          <div className="p-2 border-t border-base-300 text-sm">
              Logged in as: **{user?.role}**
          </div>
        </aside>

        {/* 2. Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {/* Navbar (Header) */}
          <nav className="navbar bg-base-100 shadow-md">
            <div className="flex-1">
              <h1 className="text-2xl font-semibold p-4">
                  Hello, {user?.firstName}!
              </h1>
            </div>
            <div className="flex-none p-4">
              <span className="badge badge-lg badge-info">Leave Balance: {user?.leaveBalance || 0} days</span>
            </div>
          </nav>

          {/* Page Content */}
          <div className="p-8">
            <Outlet /> {/* Renders the current route's page component */}
          </div>
        </main>
      </div>
    );
};

export default Layout;