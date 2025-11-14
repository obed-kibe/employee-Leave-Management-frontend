// src/pages/LoginPage.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { useAuth } from '../AuthContext'; 
import type { LoginCredentials, User } from '../types.d.ts'; 

const LoginPage: React.FC = () => {
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: '',
  });
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // --- TEMPORARY MOCK LOGIN LOGIC (for testing roles) ---
    const mockToken = 'mock_jwt_token';
    let mockUser: User | null = null;
    let redirectPath = '/';

    if (credentials.email === 'admin@elm.com' && credentials.password === 'password') {
        mockUser = { id: 1, firstName: 'Admin', lastName: 'User', email: credentials.email, role: 'Admin', leaveBalance: 30 };
        redirectPath = '/admin-dashboard'; 
    } else if (credentials.email === 'manager@elm.com' && credentials.password === 'password') {
        mockUser = { id: 2, firstName: 'Jane', lastName: 'Manager', email: credentials.email, role: 'Manager', leaveBalance: 25 };
        redirectPath = '/manager-dashboard';
    } else if (credentials.email === 'employee@elm.com' && credentials.password === 'password') {
        mockUser = { id: 3, firstName: 'Obed', lastName: 'Employee', email: credentials.email, role: 'Employee', leaveBalance: 21 };
        redirectPath = '/'; 
    } else {
        alert('Invalid credentials! Try email: admin@elm.com, manager@elm.com, or employee@elm.com with password: password');
        return;
    }

    if (mockUser) {
      login(mockToken, mockUser as User);
      navigate(redirectPath);
    }
  };

  return (
    <AuthForm 
        title="Employee Login" 
        onSubmit={handleSubmit}
        emailValue={credentials.email} 
        passwordValue={credentials.password} 
        onInputChange={handleInputChange} 
    />
  );
};

export default LoginPage;