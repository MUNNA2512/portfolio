
import {
    SiHtml5, SiCss3, SiJavascript, SiReact, SiTailwindcss, SiTypescript, SiRedux,
    SiNodedotjs, SiExpress,
    SiMongodb,
    SiC, SiPython,
    SiGit, SiPostman, SiVercel, SiUbuntu,
    SiAndroidstudio, SiWordpress, SiNextdotjs
} from 'react-icons/si';
import { Blocks } from 'lucide-react';

export const personalData = {
    name: "Munna Kumar",
    brand: "MUNNA.CODES",
};

export const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
];

export const skills = [
    // Core Frontend (sabse pehle – visual impact)
    { name: "HTML", icon: <SiHtml5 className="text-orange-600" /> },
    { name: "CSS", icon: <SiCss3 className="text-blue-500" /> },
    { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
    { name: "React", icon: <SiReact className="text-cyan-400" /> },
    { name: "Next.js", icon: <SiNextdotjs className="text-black dark:text-white" /> },
    { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
    { name: "Redux", icon: <SiRedux className="text-purple-600" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" /> },

    // Backend (Frontend ke baad – full stack proof)
    { name: "Node.js", icon: <SiNodedotjs className="text-green-500" /> },
    { name: "Express.js", icon: <SiExpress className="text-gray-700 dark:text-white" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },

    // Programming Languages (foundation)
    { name: "C", icon: <SiC className="text-blue-500" /> },
    { name: "Python", icon: <SiPython className="text-yellow-300" /> },

    // Tools & Dev Environment
    { name: "Git", icon: <SiGit className="text-orange-600" /> },
    { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
    { name: "Vercel", icon: <SiVercel className="text-black dark:text-white" /> },
    { name: "Ubuntu (Linux)", icon: <SiUbuntu className="text-orange-600" /> },

    // Platform / Ecosystem
    { name: "Android Studio", icon: <SiAndroidstudio className="text-green-400" /> },
    { name: "WordPress", icon: <SiWordpress className="text-blue-600" /> },

    // AI / Extras (end me — garnish, main dish nahi)
    { name: "MIT AI", icon: <Blocks className="text-yellow-500" /> },
];


export const projects = [
    {
        title: "Restaurant Management System",
        description: "A Full-featured Restaurant Management System with cart, checkout, and admin dashboard.",
        tags: ["Next.js", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
        imageUrl: "/res.png",
        demoUrl: "https://restaurant-webxcel.vercel.app/",
        repoUrl: "https://github.com/MUNNA2512/Restaurant",
    },
    {
        title: "Hostel Management System",
        description: "A Smart Hostel Management System for easy management of hostel Speacially For GP Siwan.",
        tags: ["React", "Node.js", "Express", "MongoDB"],
        imageUrl: "/hms.png",
        demoUrl: "https://hms-frontend-spdj.onrender.com",
        repoUrl: "https://github.com/MUNNA2512/HMS-frontend",
    },
    {
        title: "Bandhik Management System   ",
        description: "A Full-featured Bandhik Management to Manage Pawns, likely Gold Loan Specially For Jewellers and admin dashboard.",
        tags: ["TypeScript", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
        imageUrl: "/bandhik.png",
        demoUrl: "https://bms-frontend-nu.vercel.app/add-bandhik",
        repoUrl: "https://github.com/MUNNA2512/BMS-frontend",
    },
];

export const experience = [
    {
        company: "Personal Projects / WebXcel Infotech",
        role: "Full Stack Developer (Self Projects)",
        date: "2024 – Present",
        description: "Worked on full-stack web projects using React, Node.js, Express, and MongoDB. Built authentication systems, REST APIs, and responsive user interfaces.",
    },
    {
        company: "Independent Learning",
        role: "Frontend Developer (Practice & Learning)",
        date: "2023 – 2024",
        description: "Developed frontend projects using HTML, CSS, JavaScript, React, and Tailwind CSS. Focused on UI design, component-based architecture, and API integration.",
    },
];

export const webXcelData = {
    title: "About WebXcel Infotech",
    description: "WebXcel Infotech Pvt. Ltd. is a web development company focused on building modern, responsive, and scalable websites for businesses and individuals.",
    mission: "We specialize in website development, frontend & backend solutions, and custom web applications. Our goal is to deliver clean UI, reliable backend, and performance-focused solutions that help clients grow their online presence.",
    services: [
        "Website Design & Development",
        "Full Stack Web Applications",
        "Business & Portfolio Websites",
        "Maintenance & Support"
    ]
};
