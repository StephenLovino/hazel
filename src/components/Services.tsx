"use client";
import React, { useRef } from "react";
import { Plus } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        id: "01",
        title: "Branding",
        description: "I create unique brand identities that help companies stand out.",
        tags: ["Logo Design", "Brand Guidelines", "Visual Identity"]
    },
    {
        id: "02",
        title: "Product Design",
        description: "I design intuitive and user-friendly interfaces for web and mobile.",
        tags: ["UI/UX Design", "Prototyping", "Design Systems"]
    },
    {
        id: "03",
        title: "Development",
        description: "I build fast, responsive, and scalable websites and applications.",
        tags: ["Web Development", "React/Next.js", "CMS Integration"]
    },
    {
        id: "04",
        title: "Motion Design",
        description: "I add life to your products with smooth and engaging animations.",
        tags: ["2D Animation", "Interaction Design", "Micro-interactions"]
    }
];

export default function Services() {
    const container = useRef(null);

    useGSAP(() => {
        const items = gsap.utils.toArray('.service-item');
        items.forEach((item: any) => {
            gsap.from(item, {
                opacity: 0,
                y: 50,
                duration: 0.8,
                scrollTrigger: {
                    trigger: item,
                    start: "top 90%",
                    toggleActions: "play none none reverse"
                }
            });
        });
    }, { scope: container });

    return (
        <section ref={container} id="services" className="py-20 md:py-32 border-t border-[#E5E5E5]">
            <div className="flex flex-col md:flex-row justify-between items-start mb-16">
                <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight mb-6 md:mb-0 text-[#0C0407]">My Services</h2>
                <p className="max-w-md text-[#666666] text-lg">
                    I offer a range of services to help you build your digital presence
                    from scratch or improve your existing products.
                </p>
            </div>

            <div className="flex flex-col">
                {services.map((service, index) => (
                    <div key={index} className="service-item group border-t border-[#E5E5E5] py-10 md:py-14 grid grid-cols-1 md:grid-cols-12 gap-y-6 transition-colors hover:bg-white">
                        <div className="md:col-span-3">
                            <span className="text-xl md:text-2xl font-mono text-[#CCCCCC] group-hover:text-[#0C0407] transition-colors">
                                [{service.id}]
                            </span>
                        </div>

                        <div className="md:col-span-5">
                            <h3 className="text-3xl md:text-4xl font-semibold mb-4 text-[#0C0407]">{service.title}</h3>
                            <p className="text-[#666666] text-lg max-w-sm">{service.description}</p>
                        </div>

                        <div className="md:col-span-4 flex flex-col justify-between items-start md:items-end">
                            <div className="flex flex-wrap gap-2 justify-end mb-4 md:mb-0">
                                {service.tags.map((tag, i) => (
                                    <span key={i} className="text-sm border border-[#E5E5E5] px-3 py-1 rounded-full text-[#666666]">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <div className="md:mt-0 opacity-0 group-hover:opacity-100 transition-opacity bg-[#0C0407] text-[#FFFFFF] p-2 rounded-full">
                                <Plus size={24} />
                            </div>
                        </div>
                    </div>
                ))}
                {/* Closing border */}
                <div className="border-t border-[#E5E5E5]"></div>
            </div>
        </section>
    );
}
