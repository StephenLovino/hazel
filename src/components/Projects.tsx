"use client";
import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: "Brander",
        category: "Branding",
        image: "/project-1.png",
        description: "A complete brand identity for a modern startup."
    },
    {
        title: "Arcane",
        category: "Web Design",
        image: "/project-2.png",
        description: "Futuristic website design for a gaming platform."
    },
    {
        title: "Quorra",
        category: "Product Design",
        image: "/project-3.png",
        description: "SaaS dashboard interface with focus on usability."
    },
    {
        title: "Flux",
        category: "Mobile App",
        image: "/project-4.png",
        description: "Finance management app for Gen Z."
    }
];

export default function Projects() {
    const container = useRef(null);

    useGSAP(() => {
        const items = gsap.utils.toArray('.project-card');
        items.forEach((item: any, i) => {
            gsap.from(item, {
                opacity: 0,
                y: 100,
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: item,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            });
        });
    }, { scope: container });

    return (
        <section ref={container} id="projects" className="py-20 md:py-32">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                <div>
                    <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight mb-2 text-[#0C0407]">Featured Work</h2>
                    <p className="text-[#666666] text-lg">Selected projects from the last few years.</p>
                </div>
                <Link href="#" className="hidden md:flex items-center gap-2 text-lg font-medium border-b border-[#0C0407] pb-1 hover:opacity-70 transition-opacity">
                    View All Projects <ArrowUpRight size={20} />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
                {projects.map((project, index) => (
                    <div key={index} className="project-card group cursor-pointer">
                        <div className="aspect-[4/3] bg-[#E5E5E5] rounded-2xl overflow-hidden mb-6 relative">
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>

                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-2xl font-bold mb-1 group-hover:underline decoration-2 underline-offset-4 text-[#0C0407]">{project.title}</h3>
                                <p className="text-[#666666]">{project.description}</p>
                            </div>
                            <span className="border border-[#E5E5E5] px-3 py-1 rounded-full text-xs uppercase font-medium bg-white text-[#666666]">
                                {project.category}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-12 md:hidden">
                <Link href="#" className="flex items-center justify-center gap-2 text-lg font-medium border border-[#0C0407] py-3 rounded-full w-full">
                    View All Projects <ArrowUpRight size={20} />
                </Link>
            </div>
        </section>
    );
}
