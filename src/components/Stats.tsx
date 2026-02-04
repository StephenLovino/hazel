"use client";
import React from "react";

const stats = [
    { value: "16", label: "Years Experience" },
    { value: "60+", label: "Projects Completed" },
    { value: "45", label: "Happy Clients" },
    { value: "12", label: "Awards Won" }
];

export default function Stats() {
    return (
        <section className="py-20 border-b border-[#E5E5E5]">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-[#E5E5E5] border-t border-b border-[#E5E5E5] bg-white">
                {stats.map((stat, index) => (
                    <div key={index} className="p-8 md:p-12 text-center flex flex-col items-center justify-center">
                        <span className="text-5xl md:text-7xl font-bold mb-2 block">{stat.value}</span>
                        <span className="text-[#666666] uppercase tracking-widest text-sm font-medium">{stat.label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}
