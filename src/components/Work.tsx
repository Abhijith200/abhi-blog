"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["Web Development"];

const projects = [
    {
        id: 1,
        title: "Fitness & Health",
        description: "A responsive fitness website designed to present fitness services and provide visitors with a clear, modern browsing experience. ",
        category: "Web Development",
        image: "/projects/project4.png",
        link: "https://slog-fitness.web.app/",
    },
    {
        id: 2,
        title: "Job Placement Portal",
        description: "A job listing and career platform that helps users explore opportunities and access career-related information.",
        category: "Web Development",
        image: "/projects/project2.png",
        link: "https://betterjob-placement.web.app/",
    },
    {
        id: 3,
        title: "Business Consulting",
        description: "A business consulting website that presents the company's services, information and contact pathways in a clear, professional layout.",
        category: "Web Development",
        image: "/projects/grayford.jpg",
        link: "https://www.grayfordconsultants.com/",
    },
    {
        id: 4,
        title: "Aurum & Stone Jewels",
        description: "A jewellery website showcasing product imagery and brand identity through a polished, responsive presentation.",
        category: "Web Development",
        image: "/projects/project3.jpeg",
        link: "http://aurum-gold-two.vercel.app/",
    },
    {
        id: 5,
        title: "GridView Marketing Agency",
        description: "A Modern Digital Marketing Agency",
        category: "Web Development",
        image: "/projects/gridview.png",
        link: "https://gridviewmarketing.vercel.app/",
    },
    {
        id: 6,
        title: "Origon",
        description: "Premium Chocolate Brand Website",
        category: "Web Development",
        image: "/projects/origon.png",
        link: "https://origon-in.vercel.app/",
    },
];

export function Work({ showMore = false }: { showMore?: boolean }) {
    const [activeCategory, setActiveCategory] = useState("All");

    let filteredProjects = activeCategory === "All"
        ? projects
        : projects.filter((p) => p.category === activeCategory);

    if (showMore) {
        filteredProjects = filteredProjects.slice(0, 4);
    }

    return (
        <section id="work" className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-white mb-4">
                        My Recent Works
                    </h2>

                    <div className="flex flex-wrap justify-center gap-2 mt-8 bg-black/40 p-2 rounded-full border border-white/10 backdrop-blur-sm">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat
                                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg"
                                    : "text-white/60 hover:text-white"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <motion.div className="grid md:grid-cols-2 gap-8" layout>
                    <AnimatePresence>
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="group relative group rounded-3xl overflow-hidden border border-white/10 bg-white/5"
                            >
                                <div className="relative aspect-[16/10] overflow-hidden">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>

                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                    <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                                    <p className="text-white/70 mb-4">{project.description}</p>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium text-primary">{project.category}</span>
                                        <a href={project.link} target="_blank" rel="noopener noreferrer">
                                            <Button size="sm" variant="outline" className="rounded-full border-white/20">View Project</Button>
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {showMore && (
                    <div className="flex justify-center mt-16">
                        <Link href="/work">
                            <Button size="lg" variant="outline" className="rounded-full px-8 border-purple-500/50 hover:bg-purple-500/10 transition-all group">
                                View All Projects
                                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                            </Button>
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
}
