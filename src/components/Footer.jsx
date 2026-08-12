import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const Footer = () => (
    <footer className="w-full py-stack-md bg-surface-container dark:bg-primary-container border-t border-slate-line">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-12">
            <div className="col-span-1 md:col-span-2">
                <div className="mb-4 inline-block">
                    <Logo />
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-sm mb-6 mt-4">
                    Tailored Designs For A Unique You. Premium interior design services focusing on architectural precision and modern luxury.
                </p>
            </div>
            <div className="flex flex-col gap-3">
                <h4 className="font-button text-button text-primary mb-2 uppercase">Services</h4>
                <Link to="/" className="font-body-md text-body-md text-on-surface-variant hover:text-terracotta-muted transition-colors">Modular Kitchens</Link>
                <Link to="/" className="font-body-md text-body-md text-on-surface-variant hover:text-terracotta-muted transition-colors">Modular Wardrobes</Link>
                <Link to="/" className="font-body-md text-body-md text-on-surface-variant hover:text-terracotta-muted transition-colors">Duplex Design</Link>
            </div>
            <div className="flex flex-col gap-3">
                <h4 className="font-button text-button text-primary mb-2 uppercase">Quick Links</h4>
                <Link to="/about" className="font-body-md text-body-md text-on-surface-variant hover:text-terracotta-muted transition-colors">About Us</Link>
                <a className="font-body-md text-body-md text-on-surface-variant hover:text-terracotta-muted transition-colors" href="#">Contact Us</a>
                <a className="font-body-md text-body-md text-on-surface-variant hover:text-terracotta-muted transition-colors" href="#">Terms & Conditions</a>
                <a className="font-body-md text-body-md text-on-surface-variant hover:text-terracotta-muted transition-colors" href="#">Warranty</a>
            </div>
        </div>
        
        {/* Disclaimers */}
        <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto border-t border-slate-line/50 pt-8 pb-4">
            <p className="font-body-md text-sm text-on-surface-variant text-center md:text-left mb-6">
                ¹For full scope, please visit, www.iconnest.co.in | ²For kitchen, wardrobes and storage | ³In comparison with a branded player and for exact scope | ⁴Booking amount is 5% of the final quote or Rs.25000, whichever is higher
            </p>
            
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <span className="font-body-md text-sm text-on-surface-variant text-center md:text-left">
                    © 2023 Icon Nest - All rights reserved - Designed and Developed by কolaz Media & Rwitam Sil
                </span>
                <div className="flex gap-4">
                    <a className="text-on-surface-variant hover:text-terracotta-muted transition-colors" href="#"><span className="material-symbols-outlined" style={{fontSize: '20px'}}>mail</span></a>
                    <a className="text-on-surface-variant hover:text-terracotta-muted transition-colors" href="#"><span className="material-symbols-outlined" style={{fontSize: '20px'}}>call</span></a>
                </div>
            </div>
        </div>
    </footer>
);

export default Footer;
