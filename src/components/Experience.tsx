"use client";

import { BadgeCheck, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const experience = [
    {
        date: "2026 - present",
        title: "Frontend Developer",
        company: "Niyadina Solutions",
        description: "Working on business website using Duda, including page layouts, content updates, responsive implementation and website maintenance.",
        color: "group-hover:text-purple-400",
    },
    {
        date: "2026 - 2026",
        title: "Frontend React Developer",
        company: "Niveosys Technologies",
        description:"Worked on React.js interfaces, reusable components and API integration in collaboration with backend developers.",
        color: "group-hover:text-purple-400",
    },
    {
        date: "2024 - Present",
        title: "Frontend Developer",
        company: "Future Consultancy",
        description: "Developing responsive web interfaces and supporting modern frontend projects.",
        color: "group-hover:text-pink-400",
    },
    {
        date: "2024 - 2025",
        title: "Software Associate",
        company: "CVS Info Solutions",
        description:"Built and improved React-based UI components, integrated REST APIs and supported responsive frontend development.",
        color: "group-hover:text-blue-400",
    },
];

const education = [
    {
        date: "2021 - 2024",
        title: "Bachelor of Computer Application",
        school: "University of Calicut",
    },
    {
        date: "2020 - 2021",
        title: "Plus Two",
        school: "HMY Higher Secondary School",
    },
    // {
    //     date: "2014 - 2016",
    //     title: "Web Development Certification",
    //     school: "Online Academy",
    // },
    // {
    //     date: "2012 - 2014",
    //     title: "Computer Science Basics",
    //     school: "High School",
    // },
];

export function Experience() {
    return (
        <>
            <section id="experience" className="py-24 bg-background">
                <div className="container mx-auto px-6">
                    <div className="flex items-center gap-4 mb-12">
                        <BadgeCheck className="text-primary w-8 h-8" />
                        <h2 className="text-3xl font-bold text-gradient">My Experience</h2>
                    </div>

                    <div className="space-y-6">
                        {experience.map((item, index) => (
                            <div
                                key={index}
                                className="group bg-white/5 border border-white/5 rounded-2xl p-8 hover:bg-white/10 hover:border-primary/30 transition-all duration-300"
                            >
                                <span className={cn("text-primary font-bold text-sm mb-2 block", item.color)}>
                                    {item.date}
                                </span>
                                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-white transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-white/60 text-sm mb-2">
                                    {item.company}
                                </p>
                                <p className="text-white/70 text-sm">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="education" className="py-24 bg-background">
                <div className="container mx-auto px-6">
                    <div className="flex items-center gap-4 mb-12">
                        <GraduationCap className="text-primary w-8 h-8" />
                        <h2 className="text-3xl font-bold text-gradient">My Education</h2>
                    </div>

                    <div className="space-y-6">
                        {education.map((item, index) => (
                            <div
                                key={index}
                                className="group bg-white/5 border border-white/5 rounded-2xl p-8 hover:bg-white/10 hover:border-primary/30 transition-all duration-300"
                            >
                                <span className="text-primary font-bold text-sm mb-2 block">
                                    {item.date}
                                </span>
                                <h3 className="text-xl font-bold text-white mb-1">
                                    {item.title}
                                </h3>
                                <p className="text-white/60 text-sm">
                                    {item.school}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
