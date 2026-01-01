'use client';

import { motion } from 'framer-motion';
import { experience } from '@/lib/data';

export default function Experience() {
    return (
        <section id="experience" className="py-20 bg-white dark:bg-neutral-950">
            <div className="container px-4 md:px-6 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-3xl mx-auto text-center mb-16"
                >
                    <h2 className="text-3xl font-bold mb-4 text-neutral-900 dark:text-white">Work Experience</h2>
                    <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full" />
                </motion.div>

                <div className="max-w-3xl mx-auto">
                    <div className="border-l-2 border-neutral-200 dark:border-neutral-800 ml-3 md:ml-6 space-y-12">
                        {experience.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative pl-8 md:pl-12"
                            >
                                {/* Timeline dot */}
                                <div className="absolute top-0 left-[-9px] w-4 h-4 rounded-full bg-white dark:bg-neutral-950 border-2 border-blue-500" />

                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white">{exp.role}</h3>
                                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-500/10 px-3 py-1 rounded-full w-fit mt-1 sm:mt-0">
                                        {exp.date}
                                    </span>
                                </div>
                                <h4 className="text-lg font-medium text-neutral-700 dark:text-neutral-300 mb-2">{exp.company}</h4>
                                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                                    {exp.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
