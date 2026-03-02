'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { projects } from '@/data/projects';

export default function WorkPage() {
    return (
        <div className="min-h-screen font-sans bg-background text-foreground selection:bg-accent/30">
            <Navbar />
            <main className="pt-32 pb-20">
                <div className="container px-4 mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-16 md:mb-24 text-center"
                    >
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium mb-6">
                            Selected <span className="text-muted/50">Work</span>
                        </h1>
                        <p className="text-muted text-lg md:text-xl max-w-2xl mx-auto">
                            A showcase of digital experiences crafted with precision and passion.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 row-gap-12">
                        {projects.map((project, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group"
                            >
                                <Link href={project.link} target="_blank" className="block h-full flex flex-col">
                                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-6 bg-card border border-white/5 group-hover:border-accent/20 transition-colors">
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10 duration-500" />
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                    </div>

                                    <div className="mt-auto">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-2xl font-serif font-medium group-hover:text-accent transition-colors">
                                                {project.title}
                                            </h3>
                                            <div className="p-2 rounded-full border border-white/10 group-hover:bg-accent group-hover:text-black group-hover:border-transparent transition-all duration-300">
                                                <ArrowUpRight className="w-5 h-5" />
                                            </div>
                                        </div>
                                        <p className="text-sm text-muted uppercase tracking-wider">
                                            {project.category}
                                        </p>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
