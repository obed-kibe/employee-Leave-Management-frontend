// src/pages/RegisterPage.tsx
import type React from 'react';
import AuthForm from '../components/AuthForm.tsx';

// Note: This page uses the generic AuthForm component
const RegisterPage: React.FC = () => (
    <AuthForm 
        title="Employee Registration" 
        isRegister={true} 
        onSubmit={(e) => {e.preventDefault(); alert('Registration logic not yet implemented!');}}
        emailValue=""
        passwordValue=""
        onInputChange={() => {}}
    />
);
export default RegisterPage;