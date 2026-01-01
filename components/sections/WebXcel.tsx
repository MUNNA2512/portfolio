'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Globe, Layers, Layout, Server, Shield } from 'lucide-react';
import { webXcelData } from '@/lib/data';

export default function WebXcel() {
    return (
        <section id="webxcel" className="py-20 bg-white dark:bg-neutral-900/50">
            <div className="container px-4 md:px-6 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-3xl mx-auto text-center mb-16"
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-100 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">
                        Current Venture
                    </span>
                    <h2 className="text-3xl font-bold mb-4 text-neutral-900 dark:text-white">{webXcelData.title}</h2>
                    <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="space-y-6"
                    >
                        <p className="text-xl font-medium text-neutral-800 dark:text-white leading-relaxed">
                            {webXcelData.description}
                        </p>
                        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                            {webXcelData.mission}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                            {webXcelData.services.map((service: string, index: number) => (
                                <div key={index} className="flex items-center space-x-3 text-neutral-600 dark:text-neutral-300">
                                    <div className="flex-shrink-0 w-2 h-2 rounded-full bg-blue-500" />
                                    <span>{service}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="relative"
                    >
                        <div className="relative z-10 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-8 shadow-2xl shadow-neutral-200 dark:shadow-none">
                            <div className="absolute top-0 right-0 p-4 opacity-10 text-neutral-900 dark:text-white">
                                <Layers size={120} />
                            </div>
                            <h3 className="text-2xl font-bold mb-6 text-neutral-900 dark:text-white">Why WebXcel?</h3>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="p-2 bg-blue-100 dark:bg-blue-500/10 rounded-lg text-blue-600 dark:text-blue-400">
                                        <Layout size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-neutral-900 dark:text-white">Clean UI/UX</h4>
                                        <p className="text-sm text-neutral-600 dark:text-neutral-400">Modern, aesthetic, and user-friendly designs.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="p-2 bg-purple-100 dark:bg-purple-500/10 rounded-lg text-purple-600 dark:text-purple-400">
                                        <Server size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-neutral-900 dark:text-white">Robust Backend</h4>
                                        <p className="text-sm text-neutral-600 dark:text-neutral-400">Scalable and secure server-side solutions.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="p-2 bg-green-100 dark:bg-green-500/10 rounded-lg text-green-600 dark:text-green-400">
                                        <Shield size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-neutral-900 dark:text-white">Performance</h4>
                                        <p className="text-sm text-neutral-600 dark:text-neutral-400">Optimized for speed and SEO rankings.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Decorative BG */}
                        <div className="absolute top-10 right-10 w-full h-full bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl -z-10 blur-xl" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
