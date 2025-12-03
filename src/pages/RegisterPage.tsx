import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { useAuth } from "../context/AuthContext";
import type { LoginCredentials, User } from '../types.d.ts'; 

const RegisterPage: React.FC = () => {
    const [credentials, setCredentials] = useState<LoginCredentials>({
        email: '',
        password: '',
    });
    
    const { login } = useAuth();
    const navigate = useNavigate();

    const scrollToTop = (e: React.MouseEvent) => {
        e.preventDefault(); 
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.pushState(null, '', window.location.pathname); 
    };

    const handleSectionScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const targetId = e.currentTarget.getAttribute('href')?.substring(1);
        
        if (targetId) {
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
                window.history.pushState(null, '', `#${targetId}`);
            }
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        console.log("Registration logic not yet implemented. Simulating success for:", credentials.email);

        navigate('/login'); 
    };

    return (
        <div className="drawer">
            <input id="marketing-drawer" type="checkbox" className="drawer-toggle" />
            
            <div className="drawer-content flex flex-col min-h-screen">
                <div id="top" className="flex flex-col md:flex-row min-h-screen">
                    <div className="hidden md:flex flex-col justify-center items-center p-12 lg:p-20 md:w-7/12 bg-primary text-primary-content relative">
                        <label htmlFor="marketing-drawer" className="btn btn-ghost drawer-button absolute top-4 left-4 text-primary-content z-10">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /></svg>
                        </label>
                        
                        <div className="max-w-xl">
                            <h1 className="text-6xl font-extrabold mb-6 tracking-tight">
                                ELMS: Time Simplified.
                            </h1>
                            <p className="text-xl font-light opacity-90 mb-8">
                                The modern solution for managing employee time off, built for clarity and compliance.
                            </p>
                            <ul className="space-y-4 text-left">
                                <li className="flex items-center text-lg">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    **Real-Time Leave Balance Tracking.**
                                </li>
                                <li className="flex items-center text-lg">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.27a11.954 11.954 0 01-1.29 2.548c-1.465 2.571-3.329 4.905-5.385 6.784-1.637 1.458-3.55 2.651-5.617 3.497m5.617-3.497l-3.2 1.4-1.4-3.2m8.617-2.987a11.954 11.954 0 012.548-1.29c2.571-1.465 4.905-3.329 6.784-5.385m-6.784 5.385c-1.458 1.637-2.651 3.55-3.497 5.617m3.497-5.617l1.4 3.2 3.2-1.4" /></svg>
                                    **Intuitive Request and Approval Workflows.**
                                </li>
                                <li className="flex items-center text-lg">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2m-4 0V3m0 2v2m0 0h2m-2 0h-2" /></svg>
                                    **Automated Policy Compliance Checks.**
                                </li>
                            </ul>
                            <div className="mt-8">
                                <Link to="/login" className="btn btn-outline border-2 border-primary-content text-primary-content hover:bg-primary-content hover:text-primary transition-all duration-300">
                                    Login to Account
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col bg-base-200 md:w-5/12">
                        <div className="navbar bg-white shadow-md md:hidden">
                            <div className="flex-none">
                                <label htmlFor="marketing-drawer" className="btn btn-ghost drawer-button mr-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /></svg>
                                </label>
                            </div>
                            <div className="flex-1">
                                <a href="#" onClick={scrollToTop} className="btn btn-ghost normal-case text-xl text-primary font-extrabold"> 
                                    ELMS 
                                </a>
                            </div>
                            <div className="flex-none">
                                <Link to="/login" className="btn btn-outline btn-primary btn-sm">
                                    Login
                                </Link>
                            </div>
                        </div>

                        <div className="flex-1 flex items-center justify-center p-4">
                            <AuthForm 
                                title="Register Employee" 
                                isRegister={true}
                                onSubmit={handleSubmit}
                                emailValue={credentials.email} 
                                passwordValue={credentials.password} 
                                onInputChange={handleInputChange} 
                            />
                        </div>
                    </div>
                </div>

                <section id="welcome-info" className="py-20 px-4 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-4xl font-extrabold text-center text-primary mb-4">Designed for Simplicity and Scale</h2>
                        <p className="text-lg text-gray-500 text-center mb-12">Streamline your HR processes and give your employees the clarity they deserve.</p>
                        
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="card shadow-xl p-6 bg-base-100 transition-transform duration-300 hover:scale-[1.02]">
                                <div className="flex items-center justify-center h-16 w-16 bg-primary/10 text-primary rounded-full mb-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                </div>
                                <h3 className="text-2xl font-semibold mb-2 text-primary">Instant Approvals</h3>
                                <p className="text-gray-600">Cut down on paperwork and delays. Our system routes requests instantly based on pre-defined management hierarchies for quick action.</p>
                            </div>
                            
                            <div className="card shadow-xl p-6 bg-base-100 transition-transform duration-300 hover:scale-[1.02]">
                                <div className="flex items-center justify-center h-16 w-16 bg-secondary/10 text-secondary rounded-full mb-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                </div>
                                <h3 className="text-2xl font-semibold mb-2 text-secondary">Balance Transparency</h3>
                                <p className="text-gray-600">Employees always know their current leave balance across all categories (Vacation, Sick, PTO) without needing to ask HR.</p>
                            </div>

                            <div className="card shadow-xl p-6 bg-base-100 transition-transform duration-300 hover:scale-[1.02]">
                                <div className="flex items-center justify-center h-16 w-16 bg-accent/10 text-accent rounded-full mb-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h8M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                </div>
                                <h3 className="text-2xl font-semibold mb-2 text-accent">Unified Calendar</h3>
                                <p className="text-gray-600">Managers can view team schedules at a glance to prevent conflicting time-off overlaps and ensure critical shift coverage.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="about-us" className="py-20 px-4 bg-base-200">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-4xl font-extrabold text-secondary mb-4 text-center">ELMS: Built for the Modern Workforce</h2>
                        <p className="text-lg text-gray-700 text-center">
                            We engineered ELMS to replace outdated spreadsheets and manual processes. Our mission is to provide a transparent, easy-to-use platform for both employees and management, fostering better communication and saving administrative time. Join us in making time-off management effortless.
                        </p>
                    </div>
                </section>

                <section id="contact" className="py-20 px-4 bg-white">
                    <div className="max-w-4xl mx-auto text-center p-8 border-2 border-primary/20 rounded-xl shadow-lg">
                        <h2 className="text-4xl font-extrabold text-primary mb-6">Get in Touch</h2>
                        <p className="text-xl text-gray-600 mb-8">
                            Have questions about setup or need dedicated support? Our team is here to help you get started with ELMS.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-12">
                            <div className="flex items-center space-x-3 text-xl font-semibold">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                <a href="mailto:support@elms.com" className="link link-hover text-primary">support@elms.com</a>
                            </div>
                            <div className="flex items-center space-x-3 text-xl font-semibold">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.5l1.5 4-4 1.5 1.5 4-4 1.5-1.5-4zM21 5a2 2 0 00-2-2h-3.5l-1.5 4 4 1.5-1.5 4 4-1.5 1.5-4zM12 10a2 2 0 110 4 2 2 0 010-4z" /></svg>
                                <a href="tel:+15551234567" className="link link-hover text-primary">(555) 123-4567</a>
                            </div>
                        </div>
                    </div>
                </section>
                
                <footer className="footer items-center p-4 bg-neutral text-neutral-content">
                    <div className="items-center grid-flow-col">
                        <p className="font-bold text-lg">ELMS</p>
                    </div>
                    <div className="grid-flow-col gap-4 md:place-self-center md:justify-self-end text-sm">
                        <a href="#" onClick={scrollToTop} className="link link-hover">Home</a>
                        <a href="#about-us" onClick={handleSectionScroll} className="link link-hover">About Us</a>
                        <a href="#contact" onClick={handleSectionScroll} className="link link-hover">Contact</a>
                    </div>
                </footer>
            </div>
            
            <div className="drawer-side z-50">
                <label htmlFor="marketing-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
                <ul className="menu p-4 w-64 min-h-full bg-base-100 text-base-content shadow-lg">
                    <li className="menu-title text-primary font-bold text-xl">ELMS Quick Links</li>
                    <li><a href="#" onClick={scrollToTop} className="text-lg">Home</a></li>
                    <li><a href="#about-us" onClick={handleSectionScroll} className="text-lg">About Us</a></li>
                    <li><a href="#contact" onClick={handleSectionScroll} className="text-lg">Contact</a></li>
                </ul>
            </div>
        </div>
    );
};

export default RegisterPage;