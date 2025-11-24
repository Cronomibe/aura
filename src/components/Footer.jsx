import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-charcoal text-white py-12">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
                <div className="mb-6 md:mb-0">
                    <h3 className="text-2xl font-serif font-bold">AURA</h3>
                    <p className="text-white/60 text-sm mt-2">Architecting dreams into reality.</p>
                </div>
                <div className="flex space-x-6">
                    <a href="#" className="text-white/60 hover:text-gold transition-colors">Instagram</a>
                    <a href="#" className="text-white/60 hover:text-gold transition-colors">LinkedIn</a>
                    <a href="#" className="text-white/60 hover:text-gold transition-colors">Twitter</a>
                </div>
            </div>
            <div className="container mx-auto px-6 mt-8 border-t border-white/10 pt-8 text-center md:text-left">
                <p className="text-white/40 text-xs">© 2024 Aura Architects. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
