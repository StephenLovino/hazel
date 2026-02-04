"use client";
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F9F9F9]/90 backdrop-blur-md pt-6 pb-4 border-b border-transparent">
            <div className="max-w-[1400px] mx-auto px-4 md:px-12 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold uppercase tracking-tight text-[#0C0407]">
                    Hazel
                </Link>

                <div className="hidden md:flex items-center gap-8 bg-white/80 px-8 py-3 rounded-full border border-[rgba(0,0,0,0.05)] shadow-sm">
                    <NavLink href="/">Home</NavLink>
                    <NavLink href="#projects">Projects</NavLink>
                    <NavLink href="#services">Services</NavLink>
                    <NavLink href="#about">About</NavLink>
                    <NavLink href="#blog">Blog</NavLink>
                </div>

                <Link
                    href="#contact"
                    className="flex items-center gap-2 bg-[#0C0407] text-[#FFFFFF] px-5 py-3 rounded-full text-sm font-medium hover:scale-105 transition-transform"
                >
                    Contact <ArrowUpRight size={16} />
                </Link>
            </div>
        </nav>
    );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link href={href} className="text-sm text-[#666666] hover:text-[#0C0407] transition-colors font-medium">
            {children}
        </Link>
    );
}
