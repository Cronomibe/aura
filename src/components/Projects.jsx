import React from 'react';
import { motion } from 'framer-motion';

const projects = [
    { id: 1, title: 'The Void', category: 'Residential', image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop' },
    { id: 2, title: 'Azure Tower', category: 'Commercial', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop' },
    { id: 3, title: 'Serenity Spa', category: 'Hospitality', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop' },
    { id: 4, title: 'Urban Loft', category: 'Interior', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2070&auto=format&fit=crop' },
];

const Projects = () => {
    return (
        <section id="projects" className="py-24 bg-offwhite">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <h2 className="text-4xl md:text-6xl font-serif font-bold text-charcoal">Selected Works</h2>
                    <a href="#" className="hidden md:block text-sm tracking-widest border-b border-charcoal pb-1 hover:text-gold hover:border-gold transition-colors">VIEW ALL</a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative overflow-hidden cursor-pointer"
                        >
                            <div className="aspect-[4/3] overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                            <div className="absolute bottom-0 left-0 p-8 w-full">
                                <h3 className="text-2xl font-serif text-white mb-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">{project.title}</h3>
                                <p className="text-sm text-white/80 uppercase tracking-widest translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">{project.category}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <a href="#" className="text-sm tracking-widest border-b border-charcoal pb-1">VIEW ALL</a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
