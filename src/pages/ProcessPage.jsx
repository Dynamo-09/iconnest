import React from 'react';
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
        transition: { staggerChildren: 0.15 }
    }
};

const ProcessPage = () => (
    <AnimatedPage>
        <main className="pt-24 min-h-screen">
            <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
                <motion.div 
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center mb-section-gap"
                >
                    <div className="md:col-span-6 space-y-stack-md">
                        <motion.h1 variants={fadeUpVariant} className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
                            Designing your dream home, <span className="text-terracotta-muted">seamlessly.</span>
                        </motion.h1>
                        <motion.p variants={fadeUpVariant} className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
                            Experience the ICON NEST touch combining beauty and functionality. Our use of advanced technology ensures a seamless finish.
                        </motion.p>
                        <motion.div variants={fadeUpVariant}>
                            <button className="bg-terracotta-muted text-on-primary px-8 py-3 rounded-sm font-button text-button hover:bg-opacity-90 transition-all shadow-sm">
                                BOOK FREE CONSULTATION
                            </button>
                        </motion.div>
                    </div>
                    <motion.div variants={fadeUpVariant} className="md:col-span-6 relative mt-12 md:mt-0 group overflow-hidden rounded-sm">
                        <motion.img 
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.7 }}
                            className="w-full aspect-[3/4] object-cover" 
                            src="/vibrant_kitchen.jpg"
                        />
                    </motion.div>
                </motion.div>

                <div className="bg-off-white py-section-gap -mx-margin-mobile md:-mx-margin-desktop px-margin-mobile md:px-margin-desktop">
                    <motion.div 
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        className="max-w-container-max mx-auto"
                    >
                        <motion.div variants={fadeUpVariant} className="text-center mb-16 space-y-4">
                            <span className="font-label-caps text-label-caps text-terracotta-muted tracking-widest uppercase">How it works</span>
                            <h2 className="font-headline-md text-headline-md text-primary">Our Step-by-Step Journey</h2>
                        </motion.div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                            <motion.div variants={fadeUpVariant} className="bg-surface/80 p-8 border border-slate-line/50 relative overflow-hidden group col-span-1 md:col-span-2 flex flex-col justify-end hover:shadow-lg transition-shadow">
                                <div className="absolute top-8 right-8 text-terracotta-muted/20 font-display-lg text-7xl font-bold group-hover:scale-110 transition-transform duration-500">01</div>
                                <span className="material-symbols-outlined text-4xl text-terracotta-muted">forum</span>
                                <h3 className="font-headline-md text-headline-md text-primary mt-4">Consultation</h3>
                                <p className="font-body-md text-body-md text-on-surface-variant max-w-md">We begin by understanding your vision and lifestyle.</p>
                            </motion.div>
                            <motion.div variants={fadeUpVariant} className="bg-surface p-8 border border-slate-line/50 relative overflow-hidden group col-span-1 flex flex-col justify-end hover:shadow-lg transition-shadow">
                                <div className="absolute top-8 right-8 text-terracotta-muted/20 font-display-lg text-7xl font-bold group-hover:scale-110 transition-transform duration-500">02</div>
                                <span className="material-symbols-outlined text-4xl text-terracotta-muted">view_in_ar</span>
                                <h3 className="font-headline-md text-headline-md text-primary mt-4">3D Design</h3>
                                <p className="font-body-md text-body-md text-on-surface-variant">Check 3D renders first before execution begins.</p>
                            </motion.div>
                            <motion.div variants={fadeUpVariant} className="bg-surface p-8 border border-slate-line/50 relative overflow-hidden group col-span-1 flex flex-col justify-end hover:shadow-lg transition-shadow">
                                <div className="absolute top-8 right-8 text-terracotta-muted/20 font-display-lg text-7xl font-bold group-hover:scale-110 transition-transform duration-500">03</div>
                                <span className="material-symbols-outlined text-4xl text-terracotta-muted">category</span>
                                <h3 className="font-headline-md text-headline-md text-primary mt-4">Material Selection</h3>
                                <p className="font-body-md text-body-md text-on-surface-variant">Premium finishes and high-quality modules.</p>
                            </motion.div>
                            <motion.div variants={fadeUpVariant} className="bg-surface-container-low p-8 border border-slate-line/50 relative overflow-hidden group col-span-1 md:col-span-2 flex flex-col justify-end hover:shadow-lg transition-shadow">
                                <div className="absolute top-8 right-8 text-terracotta-muted/20 font-display-lg text-7xl font-bold group-hover:scale-110 transition-transform duration-500">04</div>
                                <span className="material-symbols-outlined text-4xl text-terracotta-muted">handyman</span>
                                <h3 className="font-headline-md text-headline-md text-primary mt-4">Installation</h3>
                                <p className="font-body-md text-body-md text-on-surface-variant max-w-md">Seamless execution backed by our service warranty.</p>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    </AnimatedPage>
);

export default ProcessPage;
