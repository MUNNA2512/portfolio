'use client';

import { motion } from 'framer-motion';

export default function About() {
    return (
        <section id="about" className="py-20 bg-white dark:bg-neutral-900/50">
            <div className="container px-4 md:px-6 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-3xl mx-auto text-center mb-12"
                >
                    <h2 className="text-3xl font-bold mb-4 text-neutral-900 dark:text-white">About Me</h2>
                    <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="aspect-square relative rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-xl shadow-neutral-200/50 dark:shadow-none">
                            <img
                                src="/munna.jpeg"
                                alt="Munna Kumar"
                                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                            />
                        </div>
                        {/* Decorative elements */}
                        <div className="absolute -bottom-4 -right-4 w-full h-full border border-neutral-200 dark:border-neutral-700 rounded-2xl -z-10 bg-neutral-50 dark:bg-transparent" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="space-y-6"
                    >
                        <h3 className="text-2xl font-semibold text-neutral-900 dark:text-white">
                            Passionate about creating digital experiences
                        </h3>
                        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                            I'm a Full Stack Developer with a passion for building beautiful, responsive, and user-friendly websites.
                            I specialize in React, Next.js, and Node.js, and I'm always looking to learn new technologies.
                        </p>
                        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                            My journey started when I built my first website for a local business. Since then, I've worked on
                            various projects ranging from small business websites to complex web applications.
                        </p>
                        <div className="pt-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-white dark:bg-neutral-950 rounded-lg border border-neutral-200 dark:border-neutral-800 shadow-sm dark:shadow-none">
                                    <span className="block text-2xl font-bold text-blue-600 dark:text-blue-400">1+</span>
                                    <span className="text-sm text-neutral-500 dark:text-neutral-500">Years Experience</span>
                                </div>
                                <div className="p-4 bg-white dark:bg-neutral-950 rounded-lg border border-neutral-200 dark:border-neutral-800 shadow-sm dark:shadow-none">
                                    <span className="block text-2xl font-bold text-purple-600 dark:text-purple-400">5+</span>
                                    <span className="text-sm text-neutral-500 dark:text-neutral-500">Projects Completed</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
