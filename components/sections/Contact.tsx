'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Instagram } from 'lucide-react';

export default function Contact() {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Form submission logic would go here
        alert("This is a demo form. No data is sent.");
    };

    return (
        <section id="contact" className="py-20 bg-white dark:bg-neutral-900/50">
            <div className="container px-4 md:px-6 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-3xl mx-auto text-center mb-16"
                >
                    <h2 className="text-3xl font-bold mb-4 text-neutral-900 dark:text-white">Get In Touch</h2>
                    <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
                    <p className="text-neutral-600 dark:text-neutral-400 mt-4">
                        Have a project in mind or just want to say hi? I'd love to hear from you.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h3 className="text-2xl font-semibold mb-6 text-neutral-900 dark:text-white">Contact Information</h3>
                        <div className="space-y-6">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg text-blue-600 dark:text-blue-400">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-medium text-neutral-900 dark:text-white">Email Me</h4>
                                    <a href="mailto:munna08cs23gps@gmail.com" className="text-neutral-600 dark:text-neutral-400 hover:text-blue-600 dark:hover:text-white transition-colors">
                                        munna08cs23gps@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg text-pink-600 dark:text-pink-400">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-medium text-neutral-900 dark:text-white">Location</h4>
                                    <p className="text-neutral-600 dark:text-neutral-400">
                                        Based in India, Bihar, available worldwide.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg text-pink-500 dark:text-pink-400">
                                    <Instagram size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-medium text-neutral-900 dark:text-white">Instagram</h4>
                                    <a
                                        href="https://instagram.com/wallah.coding"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-neutral-600 dark:text-neutral-400 hover:text-pink-500 dark:hover:text-white transition-colors"
                                    >
                                        @wallah.coding
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 p-6 bg-blue-50 dark:bg-blue-500/10 rounded-xl border border-blue-100 dark:border-blue-500/20">
                            <p className="text-blue-700 dark:text-blue-200 font-medium">
                                "I'm currently available for freelance work and open to full-time opportunities."
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Name</label>
                                    <input
                                        id="name"
                                        type="text"
                                        placeholder="Your Name"
                                        className="w-full px-4 py-3 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all shadow-sm dark:shadow-none"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        placeholder="your@email.com"
                                        className="w-full px-4 py-3 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all shadow-sm dark:shadow-none"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Subject</label>
                                <input
                                    id="subject"
                                    type="text"
                                    placeholder="Project Inquiry"
                                    className="w-full px-4 py-3 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all shadow-sm dark:shadow-none"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Message</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    placeholder="Tell me about your project..."
                                    className="w-full px-4 py-3 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all shadow-sm dark:shadow-none resize-none"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity shadow-lg shadow-purple-500/20"
                            >
                                <span>Send Message</span>
                                <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
