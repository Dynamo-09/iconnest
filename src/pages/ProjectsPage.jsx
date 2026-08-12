import React, { useState } from 'react';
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

const ProjectsPage = () => {
    const [filter, setFilter] = useState('all');
    
    const projects = [
        { id: 1, title: 'The Serene Duplex', type: 'Living Area', status: 'Completed', col: 'md:col-span-8', img: '/vibrant_hero.jpg', desc: 'A harmonious blend of neutral tones and vibrant spaces.' },
        { id: 2, title: 'Vibrant Modernism', type: 'Modular Kitchen', status: '3D Render', col: 'md:col-span-4', img: '/vibrant_kitchen.jpg', desc: 'Sleek vivid cabinetry paired with striking accents.' },
        { id: 3, title: 'Urban Retreat', type: 'Bedroom', status: 'Completed', col: 'md:col-span-5', img: '/vibrant_bedroom.jpg', desc: 'Optimized space planning with integrated wardrobes and bold colors.' }
    ];

    return (
        <AnimatedPage>
            <main className="pt-24 min-h-screen">
                <motion.section 
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center"
                >
                    <motion.span variants={fadeUpVariant} className="font-label-caps text-label-caps text-terracotta-muted uppercase tracking-wider mb-4 block">Portfolio</motion.span>
                    <motion.h1 variants={fadeUpVariant} className="font-headline-lg-mobile text-headline-lg-mobile md:font-display-lg md:text-display-lg text-primary mb-6">Curated Spaces</motion.h1>
                    <motion.p variants={fadeUpVariant} className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Explore our collection of meticulously designed interiors. From initial 3D concepts to fully realized homes.</motion.p>
                </motion.section>

                <section className="pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
                    <motion.div 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="flex flex-wrap justify-center gap-8 mb-16 border-b border-slate-line"
                    >
                        {['all', 'kitchens', 'living', 'bedrooms'].map(cat => (
                            <button 
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`pb-4 font-button text-button uppercase tracking-widest transition-colors ${filter === cat ? 'active-nav-link' : 'text-on-surface'}`}
                            >
                                {cat === 'all' ? 'All Projects' : cat}
                            </button>
                        ))}
                    </motion.div>

                    <motion.div 
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        className="grid grid-cols-1 md:grid-cols-12 gap-gutter"
                    >
                        {projects.map(project => (
                            <motion.div variants={fadeUpVariant} key={project.id} className={`${project.col} group cursor-pointer mb-12 md:mb-0`}>
                                <div className="relative overflow-hidden aspect-[4/3] bg-surface-container w-full mb-6 shadow-sm group-hover:shadow-xl transition-shadow duration-500">
                                    <motion.img 
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ duration: 0.7 }}
                                        alt={project.title} 
                                        className="w-full h-full object-cover" 
                                        src={project.img}
                                    />
                                </div>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <span className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-2 block">{project.type} • {project.status}</span>
                                        <h3 className="font-headline-md text-headline-md text-primary">{project.title}</h3>
                                        <p className="font-body-md text-body-md text-on-surface-variant mt-2 max-w-md">{project.desc}</p>
                                    </div>
                                    <span className="material-symbols-outlined text-terracotta-muted opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-2">arrow_forward</span>
                                </div>
                            </motion.div>
                        ))}
                        <motion.div variants={fadeUpVariant} className="col-span-1 md:col-span-7 flex items-center justify-center p-12 bg-off-white border border-slate-line/50 mt-12 hover:border-terracotta-muted/30 transition-colors">
                            <div className="text-center">
                                <h2 className="font-headline-md text-headline-md text-primary mb-4">Start Your Transformation</h2>
                                <button className="border border-primary text-primary font-button text-button px-8 py-3 hover:bg-primary hover:text-white transition-colors duration-300">
                                    Book Free Consultation
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                </section>
            </main>
        </AnimatedPage>
    );
};

export default ProjectsPage;
