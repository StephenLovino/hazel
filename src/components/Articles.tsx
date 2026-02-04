"use client";
import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const articles = [
    {
        category: "Marketing",
        date: "Oct 12, 2023",
        title: "How to build a personal brand in 2024",
        excerpt: "Tips and strategies for creating a strong personal brand online.",
        image: "/article-1.png"
    },
    {
        category: "Design",
        date: "Sep 28, 2023",
        title: "The future of web design: Trends to watch",
        excerpt: "Exploring the latest trends in web design and development.",
        image: "/article-2.png"
    },
    {
        category: "Business",
        date: "Aug 15, 2023",
        title: "Starting a freelance business from scratch",
        excerpt: "A step-by-step guide to launching your own freelance career.",
        image: "/article-3.png"
    }
];

export default function Articles() {
    const container = useRef(null);

    useGSAP(() => {
        gsap.from(".article-card", {
            opacity: 0,
            y: 50,
            duration: 0.8,
            stagger: 0.2,
            scrollTrigger: {
                trigger: container.current,
                start: "top 75%",
                toggleActions: "play none none reverse"
            }
        });
    }, { scope: container });

    return (
        <section ref={container} id="blog" className="py-20 md:py-32 border-t border-[#E5E5E5]">
            <div className="flex justify-between items-end mb-16">
                <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight text-[#0C0407]">Latest Articles</h2>
                <Link href="#" className="hidden md:flex items-center gap-2 font-medium hover:opacity-70 text-[#0C0407]">
                    View All <ArrowRight size={20} />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {articles.map((article, index) => (
                    <div key={index} className="article-card group cursor-pointer">
                        <div className="aspect-[16/10] bg-[#E5E5E5] rounded-xl mb-6 relative overflow-hidden">
                            <Image
                                src={article.image}
                                alt={article.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide z-10 text-[#0C0407]">
                                {article.category}
                            </div>
                        </div>

                        <div className="flex items-center gap-3 mb-3 text-sm text-[#666666]">
                            <span>{article.date}</span>
                        </div>

                        <h3 className="text-2xl font-bold mb-3 leading-snug group-hover:underline decoration-2 underline-offset-4 text-[#0C0407]">{article.title}</h3>
                        <p className="text-[#666666] mb-4 line-clamp-2">{article.excerpt}</p>

                        <span className="flex items-center gap-2 font-medium text-sm group-hover:gap-3 transition-all text-[#0C0407]">
                            Read More <ArrowRight size={16} />
                        </span>
                    </div>
                ))}
            </div>

            <div className="mt-12 md:hidden">
                <Link href="#" className="flex items-center justify-center gap-2 font-medium border border-[#0C0407] py-3 rounded-full text-[#0C0407]">
                    View All Articles <ArrowRight size={20} />
                </Link>
            </div>
        </section>
    );
}
