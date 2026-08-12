import React from 'react';
import { motion } from 'framer-motion';
import AnimatedPage from '../components/AnimatedPage';
import { Link } from 'react-router-dom';

const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const AboutPage = () => (
    <AnimatedPage>
        <main className="pt-24 min-h-screen pb-section-gap">
            {/* Hero Section */}
            <section className="pt-16 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
                <motion.div 
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center"
                >
                    <div className="md:col-span-7 z-10 md:-mr-12">
                        <motion.h1 
                            variants={fadeInUp}
                            className="font-headline-lg-mobile md:font-display-lg text-headline-lg-mobile md:text-display-lg text-primary mb-6"
                        >
                            Beautifying homes, <br/>
                            <span className="text-terracotta-muted italic">expanding horizons.</span>
                        </motion.h1>
                        
                        <motion.div variants={fadeInUp} className="w-20 h-1 bg-terracotta-muted mb-8"></motion.div>
                        
                        <motion.p 
                            variants={fadeInUp}
                            className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mb-6 leading-relaxed"
                        >
                            Icon Nest is committed to execute interior & exterior projects around Kolkata that understand clients’ expectations, reflect their thoughts, and fulfill their needs through excellent collaboration, dedicated service, honesty, and utmost sincerity.
                        </motion.p>
                        
                        <motion.p 
                            variants={fadeInUp}
                            className="font-body-md text-body-md text-on-surface-variant max-w-xl mb-8 leading-relaxed opacity-90"
                        >
                            We are experts in residential and commercial projects in customizing budgets per clients’ requirements and flexibility. We have skilled interior and exterior designing professionals who can provide complete solutions to your needs. Being INTERIOR DESIGNERS, our team is always ready to take any professional challenges and ready to solve them in time.
                        </motion.p>
                        
                        <motion.div variants={fadeInUp}>
                            <Link to="/" className="inline-block px-8 py-4 bg-terracotta-muted text-white font-button text-button border-b border-terracotta-muted/50 hover:bg-opacity-90 transition-all active:scale-95 duration-200 shadow-sm shadow-terracotta-muted/20">
                                BOOK FREE CONSULTATION
                            </Link>
                        </motion.div>
                    </div>
                    <motion.div 
                        variants={fadeInUp}
                        className="md:col-span-5 relative mt-16 md:mt-0"
                    >
                        <div className="aspect-[4/5] bg-surface-container relative overflow-hidden group rounded-sm shadow-2xl">
                            <motion.img 
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.7, ease: "easeOut" }}
                                className="object-cover w-full h-full" 
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzOz03FfeIy6aHQuumuOBdX9qySEkbHNOE26yAspN2LdS_51uFzXrYZNp7TLYaoZlXPCy4l9IKM4yb9wXxgpptZMe2M6aNoYOF9U58XYWAelUL-l-36ADMTVHU-_jpGtpDKtN6lwsPNeB1WOG3iahAHgg7JCpH6RiGk5qi1HfX1wnpCWSU1iH-flxrdRF5siAUCXNKMLczlFxwM-jMbQXtYjw4SAOZpSdxU8c4h62oYwK5J9vUkaO2"
                                alt="Modern interior design"
                            />
                            <div className="absolute inset-0 bg-primary/10"></div>
                        </div>
                        
                        {/* Decorative Elements */}
                        <div className="absolute -bottom-6 -left-6 w-32 h-32 border-l-2 border-b-2 border-terracotta-muted/40 -z-10"></div>
                        <div className="absolute -top-6 -right-6 w-32 h-32 border-r-2 border-t-2 border-terracotta-muted/40 -z-10"></div>
                    </motion.div>
                </motion.div>
            </section>
        </main>
    </AnimatedPage>
);

export default AboutPage;
