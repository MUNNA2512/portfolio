import Link from 'next/link';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { personalData } from '@/lib/data';

export default function Footer() {
    return (
        <footer className="bg-white dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-800">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                    <div className="flex flex-col items-center md:items-start">
                        <span className="text-xl font-bold text-neutral-900 dark:text-white">{personalData.brand}</span>
                        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                            Building digital experiences that matter.
                        </p>
                    </div>

                    <div className="flex space-x-6">
                        <Link href="https://github.com/MUNNA2512" target="_blank" className="text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors">
                            <span className="sr-only">GitHub</span>
                            <Github className="h-6 w-6" />
                        </Link>
                        <Link href="https://www.linkedin.com/in/munna-kumar-596453376?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" className="text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors">
                            <span className="sr-only">LinkedIn</span>
                            <Linkedin className="h-6 w-6" />
                        </Link>
                        <Link href="mailto:contact@example.com" className="text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors">
                            <span className="sr-only">Email</span>
                            <Mail className="h-6 w-6" />
                        </Link>
                    </div>
                </div>
                <div className="mt-8 border-t border-neutral-200 dark:border-neutral-800 pt-8 text-center">
                    <p className="text-base text-neutral-500 dark:text-neutral-500">
                        &copy; {new Date().getFullYear()} {personalData.name}. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
