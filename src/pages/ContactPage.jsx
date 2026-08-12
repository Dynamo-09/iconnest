import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedPage from '../components/AnimatedPage';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        enquiry: '',
        agree: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Form submission logic would go here
        alert('Message sent successfully!');
    };

    return (
        <AnimatedPage>
            <main className="pt-24 min-h-screen bg-surface-container relative">
                {/* Background Image Overlay */}
                <div className="absolute inset-0 z-0">
                    <img 
                        src="/vibrant_hero.jpg" 
                        alt="Contact Background" 
                        className="w-full h-full object-cover opacity-20 filter blur-sm"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-surface/80 to-surface"></div>
                </div>

                <div className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    
                    {/* Left Column Text */}
                    <div>
                        <span className="font-label-caps text-label-caps text-terracotta-muted uppercase tracking-widest mb-4 block">Get in Touch</span>
                        <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-primary mb-6">
                            Let's design your <span className="text-vibrant-purple italic">dream space.</span>
                        </h1>
                        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mb-8">
                            Our team of expert designers is ready to bring your vision to life. Fill out the form and we'll get back to you within 24 hours.
                        </p>
                        
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <span className="material-symbols-outlined text-vibrant-purple text-2xl">call</span>
                                <span className="font-body-md text-on-surface-variant">+91 97489 05581</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="material-symbols-outlined text-vibrant-purple text-2xl">mail</span>
                                <span className="font-body-md text-on-surface-variant">hello@iconnest.co.in</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="material-symbols-outlined text-vibrant-purple text-2xl">location_on</span>
                                <span className="font-body-md text-on-surface-variant">Kolkata, West Bengal</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column Form (Screenshot Replica) */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-white rounded-2xl p-8 md:p-10 shadow-2xl shadow-vibrant-purple/10 max-w-md w-full mx-auto"
                    >
                        <form onSubmit={handleSubmit} className="space-y-8">
                            
                            {/* Name Input */}
                            <div className="relative border-b border-slate-line/80 focus-within:border-vibrant-purple transition-colors">
                                <input 
                                    type="text" 
                                    name="name"
                                    id="name"
                                    placeholder=" "
                                    required
                                    className="peer w-full bg-transparent pt-4 pb-2 text-on-surface font-body-md focus:outline-none"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                                <label 
                                    htmlFor="name" 
                                    className="absolute left-0 top-4 text-on-surface-variant font-body-md transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-vibrant-purple peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs"
                                >
                                    Name <span className="text-red-500">*</span>
                                </label>
                            </div>

                            {/* Email Input */}
                            <div className="relative border-b border-slate-line/80 focus-within:border-vibrant-purple transition-colors">
                                <input 
                                    type="email" 
                                    name="email"
                                    id="email"
                                    placeholder=" "
                                    required
                                    className="peer w-full bg-transparent pt-4 pb-2 text-on-surface font-body-md focus:outline-none"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                                <label 
                                    htmlFor="email" 
                                    className="absolute left-0 top-4 text-on-surface-variant font-body-md transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-vibrant-purple peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs"
                                >
                                    Email Address <span className="text-red-500">*</span>
                                </label>
                            </div>

                            {/* Phone Input with Flag */}
                            <div className="relative border-b border-slate-line/80 focus-within:border-vibrant-purple transition-colors flex items-end">
                                <div className="flex items-center gap-2 pb-2 pr-3 border-r border-slate-line/50">
                                    <img src="https://flagcdn.com/w20/in.png" alt="India flag" className="w-5" />
                                </div>
                                <div className="relative w-full ml-3">
                                    <input 
                                        type="tel" 
                                        name="phone"
                                        id="phone"
                                        placeholder=" "
                                        required
                                        className="peer w-full bg-transparent pt-4 pb-2 text-on-surface font-body-md focus:outline-none"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                    <label 
                                        htmlFor="phone" 
                                        className="absolute left-0 top-4 text-on-surface-variant font-body-md transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-vibrant-purple peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs"
                                    >
                                        Phone <span className="text-red-500">*</span>
                                    </label>
                                </div>
                            </div>

                            {/* Enquiry Input */}
                            <div className="relative border-b border-slate-line/80 focus-within:border-vibrant-purple transition-colors">
                                <input 
                                    type="text" 
                                    name="enquiry"
                                    id="enquiry"
                                    placeholder=" "
                                    className="peer w-full bg-transparent pt-4 pb-2 text-on-surface font-body-md focus:outline-none"
                                    value={formData.enquiry}
                                    onChange={handleChange}
                                />
                                <label 
                                    htmlFor="enquiry" 
                                    className="absolute left-0 top-4 text-on-surface-variant font-body-md transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-vibrant-purple peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs"
                                >
                                    Enquiry
                                </label>
                            </div>

                            {/* Terms Checkbox */}
                            <div className="flex items-start gap-3 mt-6">
                                <input 
                                    type="checkbox" 
                                    id="agree" 
                                    name="agree"
                                    required
                                    className="mt-1 w-4 h-4 text-vibrant-purple border-slate-line/80 focus:ring-vibrant-purple rounded cursor-pointer"
                                    checked={formData.agree}
                                    onChange={handleChange}
                                />
                                <label htmlFor="agree" className="font-body-md text-sm text-on-surface-variant leading-tight cursor-pointer">
                                    By submitting this form, you agree to the privacy policy & terms and conditions
                                </label>
                            </div>

                            {/* Submit Button */}
                            <button 
                                type="submit" 
                                className="w-full bg-vibrant-purple text-white font-button text-button py-4 rounded-xl shadow-md hover:bg-opacity-90 transition-all active:scale-95 duration-200 mt-8"
                            >
                                Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>
            </main>
        </AnimatedPage>
    );
};

export default ContactPage;
