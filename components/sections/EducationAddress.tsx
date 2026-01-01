'use client';

import { motion } from 'framer-motion';

export default function EducationAddress() {
    return (
        <section id="education" className="py-20 bg-white dark:bg-neutral-950">
            <div className="container px-4 md:px-6 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-3xl mx-auto text-center mb-16"
                >
                    <h2 className="text-3xl font-bold mb-4 text-neutral-900 dark:text-white">Education & Address</h2>
                    <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="space-y-4"
                    >
                        <h3 className="text-xl font-bold text-neutral-900 dark:text-white border-l-4 border-blue-500 pl-4">Education</h3>
                        <div className="pl-5 space-y-1">
                            <p className="text-lg font-semibold text-neutral-800 dark:text-neutral-200">
                                Diploma in Computer Science & Engineering
                            </p>
                            <p className="text-neutral-600 dark:text-neutral-400">
                                State Board of Technical Education (SBTE), Bihar
                            </p>
                            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                                Expected Graduation: 2029
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="space-y-4"
                    >
                        <h3 className="text-xl font-bold text-neutral-900 dark:text-white border-l-4 border-purple-500 pl-4">Address</h3>
                        <div className="pl-5">
                            <p className="text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed">
                                Jamo Bazar, Siwan, Bihar, India
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
