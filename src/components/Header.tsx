import React, { useState } from 'react';
import { Menu, X, Music } from 'lucide-react';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: 'Home', href: '#' },
        { name: 'Strumenti', href: '#strumenti' },
        { name: 'Iscrizione', href: '#iscrizione' },
        { name: 'FAQ', href: '#faq' },
    ];

    return (
        <header className="fixed w-full bg-white/95 backdrop-blur-sm shadow-sm z-50 border-b border-gray-100">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    {/* Logo/Title */}
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#003366] rounded-lg flex items-center justify-center text-white">
                            <Music size={24} />
                        </div>
                        <div>
                            <h1 className="text-lg md:text-xl font-bold text-[#003366] leading-tight">
                                I.C. G. Marconi
                            </h1>
                            <p className="text-xs text-[#C5A059] font-bold tracking-wider uppercase">
                                Indirizzo Musicale
                            </p>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex gap-8">
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-gray-600 hover:text-[#003366] font-medium transition-colors text-sm uppercase tracking-wide"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="/Regolamento-dei-percorsi-ad-indirizzo-musicale-ai-sensi-del-DI-176-2022.pdf"
                            target="_blank"
                            className="px-4 py-2 bg-[#003366] text-white rounded-full text-sm font-bold hover:bg-[#002244] transition-colors"
                        >
                            Regolamento
                        </a>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-gray-600 hover:text-[#003366]"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Menu"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-lg animate-in slide-in-from-top-5">
                    <div className="flex flex-col p-4 space-y-4">
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-gray-600 hover:text-[#003366] font-medium py-2 border-b border-gray-50 last:border-0"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="/Regolamento-dei-percorsi-ad-indirizzo-musicale-ai-sensi-del-DI-176-2022.pdf"
                            target="_blank"
                            className="text-[#C5A059] font-bold py-2"
                            onClick={() => setIsOpen(false)}
                        >
                            Scarica Regolamento
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
