'use client';

import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { projects } from '@/lib/data';

export default function Projects() {
    return (
        <section id="projects" className="py-20 bg-white dark:bg-neutral-900/50">
            <div className="container px-4 md:px-6 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-3xl mx-auto text-center mb-16"
                >
                    <h2 className="text-3xl font-bold mb-4 text-neutral-900 dark:text-white">Featured Projects</h2>
                    <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
                    <p className="text-neutral-600 dark:text-neutral-400 mt-4">
                        A selection of projects that showcase my skills and passion for development.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group bg-white dark:bg-neutral-950 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 hover:border-blue-500/50 dark:hover:border-neutral-700 transition-all hover:shadow-2xl hover:shadow-neutral-200 dark:hover:shadow-blue-500/10 flex flex-col"
                        >
                            <div className="h-48 bg-neutral-100 dark:bg-neutral-900 overflow-hidden relative">
                                {project.imageUrl ? (
                                    <img
                                        src={project.imageUrl}
                                        alt={project.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-neutral-800 dark:to-neutral-900 flex items-center justify-center">
                                        <span className="text-neutral-400 dark:text-neutral-700 font-medium text-lg text-center px-4">Project Preview</span>
                                    </div>
                                )}
                                {/* Overlay on hover */}
                                <div className="absolute inset-0 bg-neutral-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                    <Link
                                        href={project.repoUrl}
                                        target="_blank"
                                        className="p-2 bg-white rounded-full text-neutral-900 hover:bg-neutral-200 transition-colors"
                                    >
                                        <Github size={20} />
                                    </Link>
                                    <Link
                                        href={project.demoUrl}
                                        target="_blank"
                                        className="p-2 bg-white rounded-full text-neutral-900 hover:bg-neutral-200 transition-colors"
                                    >
                                        <ExternalLink size={20} />
                                    </Link>
                                </div>
                            </div>

                            <div className="p-6 flex-1 flex flex-col">
                                <h3 className="text-xl font-bold mb-2 text-neutral-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-4 flex-1">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-2 py-1 bg-neutral-100 dark:bg-neutral-900 text-xs text-neutral-600 dark:text-neutral-300 rounded border border-neutral-200 dark:border-neutral-800"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
