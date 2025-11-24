import React from 'react';

const About = () => {
    return (
        <section id="studio" className="py-24 bg-charcoal text-white">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight">
                            We design spaces that <span className="text-gold italic">inspire</span>.
                        </h2>
                    </div>
                    <div>
                        <p className="text-lg text-white/70 mb-6 font-light leading-relaxed">
                            Founded in 2010, Aura Architects is a multidisciplinary design studio focused on creating immersive environments. We believe that architecture is not just about buildings, but about the feelings they evoke.
                        </p>
                        <p className="text-lg text-white/70 mb-8 font-light leading-relaxed">
                            Our approach is rooted in minimalism, sustainability, and a deep respect for the context of each project. From private residences to public landmarks, we strive for perfection in every detail.
                        </p>
                        <div className="grid grid-cols-2 gap-8 mt-12">
                            <div>
                                <h4 className="text-4xl font-serif text-gold mb-2">50+</h4>
                                <p className="text-sm uppercase tracking-widest text-white/50">Awards Won</p>
                            </div>
                            <div>
                                <h4 className="text-4xl font-serif text-gold mb-2">120+</h4>
                                <p className="text-sm uppercase tracking-widest text-white/50">Projects Completed</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
