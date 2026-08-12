import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';

const Navbar = () => {
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    
    const navLinks = [
        { name: 'Services', path: '/' },
        { name: 'Projects', path: '/projects' },
        { name: 'About', path: '/about' },
        { name: 'Process', path: '/process' },
        { name: 'Contact', path: '/contact' }
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="fixed top-0 w-full z-50 glass-nav border-b border-slate-line/20 bg-surface/90 backdrop-blur-md">
            <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-3 max-w-container-max mx-auto">
                <Link to="/">
                    <Logo className="hover:opacity-90 transition-opacity" />
                </Link>
                
                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map(link => (
                        <Link 
                            key={link.name}
                            to={link.path}
                            className={`font-button text-button transition-all duration-300 hover:text-terracotta-muted ${isActive(link.path) ? 'text-terracotta-muted border-b-2 border-terracotta-muted pb-1' : 'text-on-surface'}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <Link to="/contact" className="hidden md:block bg-vibrant-purple text-white font-button text-button px-6 py-3 rounded-sm shadow-md hover:bg-vibrant-purple/90 transition-all active:scale-95 duration-200">
                        Get Free Quote
                    </Link>
                    <button 
                        className="md:hidden text-on-surface"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <span className="material-symbols-outlined text-3xl">
                            {mobileMenuOpen ? 'close' : 'menu'}
                        </span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-surface-bright p-6 border-b border-slate-line/20 flex flex-col gap-6">
                    {navLinks.map(link => (
                        <Link 
                            key={link.name}
                            to={link.path}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`font-button text-button ${isActive(link.path) ? 'text-terracotta-muted' : 'text-on-surface'}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link to="/contact" className="w-full text-center bg-vibrant-purple text-white font-button text-button py-3 rounded-sm shadow-md">
                        Get Free Quote
                    </Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
