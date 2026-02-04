"use client";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const experience = [
    {
        role: "Senior Graphic Designer",
        company: "Google",
        period: "2018 - Present"
    },
    {
        role: "Product Designer",
        company: "Apple",
        period: "2016 - 2018"
    },
    {
        role: "UI/UX Designer",
        company: "Nike",
        period: "2014 - 2016"
    },
    {
        role: "Graphic Designer",
        company: "Freelance",
        period: "2012 - 2014"
    }
];

export default function Experience() {
    const container = useRef(null);

    useGSAP(() => {
        gsap.from(".experience-item", {
            opacity: 0,
            x: -50,
            duration: 0.8,
            stagger: 0.1,
            scrollTrigger: {
                trigger: container.current,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
    }, { scope: container });

    return (
        <section ref={container} className="py-20 md:py-32">
            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight mb-16 text-center md:text-left">Experience</h2>

            <div className="flex flex-col">
                {experience.map((item, index) => (
                    <div key={index} className="experience-item flex flex-col md:flex-row justify-between items-start md:items-center py-8 border-b border-[#E5E5E5] hover:bg-white hover:px-4 transition-all duration-300 -mx-4 px-4 md:px-0 md:hover:px-4 rounded-lg">
                        <h3 className="text-2xl md:text-3xl font-semibold mb-2 md:mb-0 w-full md:w-1/3">{item.role}</h3>
                        <span className="text-lg text-[#666666] w-full md:w-1/3">{item.company}</span>
                        <span className="text-lg font-medium w-full md:w-1/3 text-left md:text-right">{item.period}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}
