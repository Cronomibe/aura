import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-offwhite">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mb-4">Start a Conversation</h2>
                    <p className="text-charcoal/60">Let's build something extraordinary together.</p>
                </div>

                <div className="max-w-2xl mx-auto">
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block text-xs uppercase tracking-widest text-charcoal/50 mb-2">Name</label>
                                <input type="text" id="name" className="w-full bg-transparent border-b border-charcoal/20 py-3 focus:outline-none focus:border-gold transition-colors" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-xs uppercase tracking-widest text-charcoal/50 mb-2">Email</label>
                                <input type="email" id="email" className="w-full bg-transparent border-b border-charcoal/20 py-3 focus:outline-none focus:border-gold transition-colors" />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-xs uppercase tracking-widest text-charcoal/50 mb-2">Message</label>
                            <textarea id="message" rows="4" className="w-full bg-transparent border-b border-charcoal/20 py-3 focus:outline-none focus:border-gold transition-colors"></textarea>
                        </div>
                        <div className="text-center mt-12">
                            <button type="submit" className="bg-charcoal text-white px-10 py-4 text-sm tracking-widest hover:bg-gold transition-colors duration-300">
                                SEND MESSAGE
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
