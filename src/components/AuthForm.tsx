import type React from 'react';
import { Link } from 'react-router-dom';

interface AuthFormProps {
    title: string;
    isRegister?: boolean; 
    onSubmit: (e: React.FormEvent) => void;
    emailValue: string;
    passwordValue: string;
    onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const AuthForm: React.FC<AuthFormProps> = ({ 
    title, 
    onSubmit, 
    isRegister = false,
    emailValue,
    passwordValue,
    onInputChange
}) => {
    return (
        <div className="p-4 w-full max-w-md"> 
            <div className="card w-full shadow-2xl bg-white rounded-xl">
                <form className="card-body" onSubmit={onSubmit}>
                    <h2 className="text-3xl font-bold text-center mb-6 text-primary">{title}</h2>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Email Address</span>
                        </label>
                        <input 
                            type="email" 
                            placeholder="user@organization.com" 
                            className="input input-bordered w-full" 
                            name="email"
                            value={emailValue} 
                            onChange={onInputChange} 
                            required
                        />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Password</span>
                        </label>
                        <input 
                            type="password" 
                            placeholder="********" 
                            className="input input-bordered w-full" 
                            name="password"
                            value={passwordValue} 
                            onChange={onInputChange} 
                            required
                        />
                    </div>

                    <div className="form-control mt-6">
                        <button className="btn btn-primary w-full" type="submit">
                            {title}
                        </button>
                    </div>
                    
                    <div className="mt-4 text-center">
                        {isRegister ? (
                            <p>Already have an account? <Link to="/login" className="link link-hover text-sm text-primary">Login here</Link></p>
                        ) : (
                            <p>Don't have an account? <Link to="/register" className="link link-hover text-sm text-primary">Register here</Link></p>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AuthForm;