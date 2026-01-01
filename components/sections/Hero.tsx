'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { personalData } from '@/lib/data';

export default function Hero() {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16 bg-white dark:bg-neutral-900/50">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]" />
            </div>

            <div className="container px-4 md:px-6 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-4"
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-neutral-100 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700 text-sm text-neutral-600 dark:text-neutral-300">
                        Available for Work
                    </span>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-neutral-900 dark:text-white">
                        Hi, I'm <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-500 bg-clip-text text-transparent">{personalData.name}</span>
                        <br />
                        Full Stack Developer
                    </h1>
                    <p className="max-w-[600px] mx-auto text-neutral-600 dark:text-neutral-400 text-lg md:text-xl">
                        I build accessible, pixel-perfect, secure, and performant web applications.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <Link
                        href="#projects"
                        className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 font-medium transition-all hover:bg-neutral-800 dark:hover:bg-neutral-200 shadow-lg shadow-neutral-200/50 dark:shadow-none"
                    >
                        View Projects
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                    <Link
                        href="#contact"
                        className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-neutral-300 dark:border-neutral-700 bg-transparent hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-700 dark:text-white font-medium transition-colors"
                    >
                        Contact Me
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
