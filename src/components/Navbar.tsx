'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const navLinks = [
    { name: 'Services', href: '/#services' },
    { name: 'Work', href: '/work' },
    { name: 'About', href: '/#about' },
    { name: 'Blog', href: '#' }, // Placeholder for now
];

export default function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false);

    // Prevent scrolling when menu is open
    React.useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-2xl font-serif font-bold text-primary tracking-tighter z-50 relative">
                    SG.
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-muted hover:text-primary transition-colors duration-300"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link href="https://wa.me/919226347261" target="_blank">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-6 py-2.5 bg-primary text-background font-medium rounded-full text-sm hover:bg-white transition-colors"
                        >
                            Let&apos;s Talk
                        </motion.button>
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden z-50 relative p-2 text-primary focus:outline-none"
                    aria-label="Toggle Menu"
                >
                    <div className="w-6 h-5 flex flex-col justify-between">
                        <span className={`w-full h-0.5 bg-current transform transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
                        <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
                        <span className={`w-full h-0.5 bg-current transform transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2.5' : ''}`} />
                    </div>
                </button>

                {/* Mobile Menu Overlay */}
                <div className={`fixed inset-0 bg-background/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center transition-all duration-500 md:hidden ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
                    <div className="flex flex-col items-center gap-8">
                        {navLinks.map((link, index) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className={`text-3xl font-serif font-medium text-primary hover:text-accent transition-all duration-300 transform ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
                                style={{ transitionDelay: `${index * 100}ms` }}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="https://wa.me/919226347261"
                            target="_blank"
                            onClick={() => setIsOpen(false)}
                            className={`mt-4 px-8 py-3 bg-primary text-background font-medium rounded-full text-lg hover:bg-white transition-all duration-300 transform ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
                            style={{ transitionDelay: '400ms' }}
                        >
                            Let&apos;s Talk
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
