"use client";
import React from "react";
import Image from "next/image";

const reviews = [
    {
        quote: "Hazel is a true professional. She delivered the project on time and exceeded our expectations.",
        author: "Sarah Johnson",
        role: "CEO, TechStart",
        avatar: "/avatar-1.png"
    },
    {
        quote: "Working with Hazel was a pleasure. Her attention to detail and design skills are top-notch.",
        author: "Michael Chen",
        role: "Product Manager, Innovate",
        avatar: "/avatar-2.png"
    },
    {
        quote: "The best designer I've worked with. She understood our vision perfectly.",
        author: "Emma Davis",
        role: "Founder, ArtSpace",
        avatar: "/avatar-3.png"
    },
    {
        quote: "Highly recommended! The website she built for us has significantly increased our conversions.",
        author: "David Wilson",
        role: "Marketing Director, GrowthCo",
        avatar: "/avatar-4.png"
    }
];

export default function Reviews() {
    return (
        <section className="py-20 md:py-32">
            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight mb-16 text-center text-[#0C0407]">What People Say</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {reviews.map((review, index) => (
                    <div key={index} className="bg-white p-10 rounded-2xl border border-[#E5E5E5] hover:shadow-lg transition-shadow">
                        <p className="text-xl md:text-2xl font-medium leading-relaxed mb-8 text-[#0C0407]">"{review.quote}"</p>

                        <div className="flex items-center gap-4">
                            <div className="relative w-12 h-12 bg-[#E5E5E5] rounded-full overflow-hidden">
                                <Image src={review.avatar} alt={review.author} fill className="object-cover" />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-[#0C0407]">{review.author}</h4>
                                <p className="text-[#666666] text-sm">{review.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
