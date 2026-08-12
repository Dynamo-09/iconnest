import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedPage from '../components/AnimatedPage';

const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2 }
    }
};

const HomePage = () => (
    <AnimatedPage>
        <main>
            {/* Full-Screen Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                {/* Background Video */}
                <div className="absolute inset-0 z-0">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                    >
                        <source src="https://cdn.coverr.co/videos/coverr-a-beautiful-living-room-4103/1080p.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-primary/40"></div>
                </div>

                {/* Hero Content */}
                <motion.div 
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center flex flex-col items-center gap-stack-md pt-20"
                >
                    <motion.span variants={fadeUpVariant} className="font-label-caps text-label-caps text-on-primary bg-primary/20 backdrop-blur-md px-4 py-2 rounded-full uppercase tracking-widest border border-white/20">
                        Premium Services
                    </motion.span>
                    <motion.h1 variants={fadeUpVariant} className="font-headline-lg-mobile text-headline-lg-mobile md:font-display-lg md:text-[80px] md:leading-[90px] text-on-primary max-w-4xl">
                        Designing your <span className="text-vibrant-purple italic font-light">dream home</span>
                    </motion.h1>
                    <motion.p variants={fadeUpVariant} className="font-body-lg text-body-lg text-on-primary/90 max-w-2xl">
                        Ideas and inspiration for creating a space that reflects your personal style. Experience the ICON NEST touch combining beauty and functionality.
                    </motion.p>
                    <motion.div variants={fadeUpVariant} className="mt-6">
                        <button className="bg-vibrant-purple text-white font-button text-button px-10 py-4 hover:bg-vibrant-purple/90 transition-all active:scale-95 duration-200 flex items-center gap-2 shadow-[0_4px_14px_0_rgba(43,10,102,0.4)] rounded-sm">
                            Start Your Project <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </button>
                    </motion.div>
                </motion.div>
            </section>

            {/* Services Bento Grid */}
            <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-section-gap border-t border-slate-line/20">
                <motion.div 
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <motion.div variants={fadeUpVariant} className="mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
                        <div className="max-w-2xl">
                            <h2 className="font-headline-md text-headline-md text-primary mb-4">Discover a range of spaces to suit any style</h2>
                            <p className="font-body-md text-body-md text-on-surface-variant">Upgrade your space with premium finishes, modern designs, and high-quality modules, all available at transparent pricing.</p>
                        </div>
                        <Link to="/projects" className="font-button text-button text-terracotta-muted flex items-center gap-2 hover:opacity-80 transition-opacity whitespace-nowrap border-b border-terracotta-muted/30 pb-1">
                            View All Projects <span className="material-symbols-outlined text-sm">east</span>
                        </Link>
                    </motion.div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
                        <motion.div variants={fadeUpVariant} className="md:col-span-8 group cursor-pointer relative overflow-hidden bg-surface-container-low h-[400px] md:h-[500px]">
                            <img alt="Modern modular kitchen" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" src="/vibrant_kitchen.jpg"/>
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-8 w-full text-white">
                                <span className="font-label-caps text-label-caps mb-2 block uppercase tracking-widest">Service</span>
                                <h3 className="font-headline-md text-headline-md mb-2">Modular Kitchens</h3>
                                <p className="font-body-md text-body-md max-w-md hidden md:block">Premium finishes and high-quality modules tailored for culinary excellence and functional flow.</p>
                            </div>
                        </motion.div>
                        <motion.div variants={fadeUpVariant} className="md:col-span-4 flex flex-col gap-gutter">
                            <div className="group cursor-pointer relative overflow-hidden bg-surface-container-low flex-1 min-h-[200px]">
                                <img alt="Modular Wardrobes" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" src="/vibrant_bedroom.jpg"/>
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent"></div>
                                <h3 className="absolute bottom-6 left-6 font-headline-md text-headline-md text-on-primary text-xl">Modular Wardrobes</h3>
                            </div>
                            <div className="group cursor-pointer relative overflow-hidden bg-surface-container-low flex-1 min-h-[200px]">
                                <img alt="Duplex Design" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" src="/vibrant_hero.jpg"/>
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent"></div>
                                <h3 className="absolute bottom-6 left-6 font-headline-md text-headline-md text-on-primary text-xl">Duplex Design</h3>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </section>

            {/* What We Offer Section */}
            <section className="bg-surface py-section-gap overflow-hidden">
                <motion.div 
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop"
                >
                    <motion.div variants={fadeUpVariant} className="text-center mb-16">
                        <h2 className="font-headline-md text-headline-md text-primary mb-4">What we offer</h2>
                        <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">Comprehensive interior solutions for every aspect of your dream home.</p>
                    </motion.div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {['Modular Kitchens', 'Modular Wardrobes', 'Lighting', 'Flooring', 'Electrical Work', 'Civil Work', 'False Ceiling', 'Wall Design & Painting'].map((service, index) => (
                            <motion.div 
                                variants={fadeUpVariant}
                                key={index} 
                                className="bg-surface-container-low p-6 border border-slate-line/30 hover:border-terracotta-muted/50 transition-colors flex flex-col items-center text-center group cursor-default shadow-sm hover:shadow-md"
                            >
                                <div className="w-12 h-12 rounded-full bg-terracotta-muted/10 flex items-center justify-center mb-4 text-terracotta-muted group-hover:scale-110 transition-transform duration-300">
                                    <span className="material-symbols-outlined">check_circle</span>
                                </div>
                                <h3 className="font-button text-button text-primary">{service}</h3>
                            </motion.div>
                        ))}
                    </div>
                    <motion.div variants={fadeUpVariant} className="mt-12 text-center">
                        <button className="bg-terracotta-muted text-white font-button text-button px-8 py-4 border-b border-terracotta-muted/50 hover:bg-terracotta-muted/90 transition-all active:scale-95 duration-200 inline-flex items-center gap-2">
                            GET FREE QUOTE
                        </button>
                    </motion.div>
                </motion.div>
            </section>

            {/* Warranty and Price Benefits */}
            <section className="bg-surface-container py-section-gap border-y border-slate-line/20">
                <motion.div 
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        <motion.div variants={fadeUpVariant}>
                            <h2 className="font-headline-md text-headline-md text-primary mb-8 border-b border-slate-line/50 pb-4">Warranty</h2>
                            <ul className="space-y-6">
                                <li className="flex gap-4">
                                    <span className="material-symbols-outlined text-terracotta-muted text-3xl shrink-0">verified</span>
                                    <div>
                                        <h4 className="font-button text-button text-primary text-lg mb-1">Up To 10-Year Product Warranty¹</h4>
                                        <p className="font-body-md text-body-md text-on-surface-variant">Stay worry-free with our warranty policy on modular products.</p>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <span className="material-symbols-outlined text-terracotta-muted text-3xl shrink-0">build</span>
                                    <div>
                                        <h4 className="font-button text-button text-primary text-lg mb-1">Up To 1-Year On-Site Service Warranty¹</h4>
                                        <p className="font-body-md text-body-md text-on-surface-variant">Warranty on on-site services such as painting, electrical, plumbing and more.</p>
                                    </div>
                                </li>
                            </ul>
                        </motion.div>
                        <motion.div variants={fadeUpVariant}>
                            <h2 className="font-headline-md text-headline-md text-primary mb-8 border-b border-slate-line/50 pb-4">Price Benefits</h2>
                            <ul className="space-y-6">
                                <li className="flex gap-4">
                                    <span className="material-symbols-outlined text-terracotta-muted text-3xl shrink-0">price_check</span>
                                    <div>
                                        <h4 className="font-button text-button text-primary text-lg mb-1">Price-Match Guarantee³</h4>
                                        <p className="font-body-md text-body-md text-on-surface-variant">Price match to a valid quote in comparison with a branded player and for exact scope.</p>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <span className="material-symbols-outlined text-terracotta-muted text-3xl shrink-0">money_off</span>
                                    <div>
                                        <h4 className="font-button text-button text-primary text-lg mb-1">No Hidden Costs</h4>
                                        <p className="font-body-md text-body-md text-on-surface-variant">Transparent costing without last-minute additions.</p>
                                    </div>
                                </li>
                            </ul>
                        </motion.div>
                    </div>
                </motion.div>
            </section>

            {/* Contact CTA Section */}
            <section className="bg-primary text-on-primary py-section-gap text-center px-margin-mobile">
                <motion.div 
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    className="max-w-3xl mx-auto"
                >
                    <motion.h2 variants={fadeUpVariant} className="font-display-lg text-headline-lg-mobile md:text-headline-lg mb-6">Your Dream Home Just One Click Away</motion.h2>
                    <motion.p variants={fadeUpVariant} className="font-body-lg text-body-lg text-on-primary/80 mb-10">Reach out on WhatsApp or give us a call for the best home design experience. Book a free consultant with our expert interior designers.</motion.p>
                    <motion.div variants={fadeUpVariant} className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        <a href="tel:+919748905581" className="bg-white text-primary font-button text-button px-8 py-4 w-full sm:w-auto hover:bg-surface-dim transition-colors flex justify-center items-center gap-2">
                            <span className="material-symbols-outlined">call</span> CALL NOW
                        </a>
                        <a href="https://wa.link/p9wwwb" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white font-button text-button px-8 py-4 w-full sm:w-auto hover:bg-opacity-90 transition-colors flex justify-center items-center gap-2">
                            <span className="material-symbols-outlined">chat</span> WHATSAPP
                        </a>
                    </motion.div>
                </motion.div>
            </section>
        </main>
    </AnimatedPage>
);

export default HomePage;
