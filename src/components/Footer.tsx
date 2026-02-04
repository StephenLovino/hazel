"use client";
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
    return (
        <footer id="contact" className="pt-20 pb-10 border-t border-[#E5E5E5]">
            <div className="flex flex-col items-center text-center mb-20 md:mb-32">
                <h2 className="text-5xl md:text-8xl font-bold uppercase tracking-tighter max-w-4xl leading-[0.9] mb-10 text-[#0C0407]">
                    Have any project idea? <br /> Contact Me
                </h2>
                <Link
                    href="mailto:hello@hazellovino.com"
                    className="bg-[#0C0407] text-[#FFFFFF] px-10 py-5 rounded-full text-xl font-medium flex items-center gap-3 hover:scale-105 transition-transform"
                >
                    Contact Now <ArrowUpRight size={24} />
                </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 border-t border-[#E5E5E5] pt-16 pb-16">
                <div>
                    <h4 className="font-bold mb-6 text-[#0C0407]">Main Pages</h4>
                    <ul className="space-y-4">
                        <li><Link href="/" className="text-[#666666] hover:text-[#0C0407]">Home</Link></li>
                        <li><Link href="#services" className="text-[#666666] hover:text-[#0C0407]">Services</Link></li>
                        <li><Link href="#projects" className="text-[#666666] hover:text-[#0C0407]">Projects</Link></li>
                        <li><Link href="#about" className="text-[#666666] hover:text-[#0C0407]">About</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-6 text-[#0C0407]">Utility Pages</h4>
                    <ul className="space-y-4">
                        <li><Link href="#" className="text-[#666666] hover:text-[#0C0407]">Style Guide</Link></li>
                        <li><Link href="#" className="text-[#666666] hover:text-[#0C0407]">Instructions</Link></li>
                        <li><Link href="#" className="text-[#666666] hover:text-[#0C0407]">Licenses</Link></li>
                        <li><Link href="#" className="text-[#666666] hover:text-[#0C0407]">Changelog</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-6 text-[#0C0407]">More Pages</h4>
                    <ul className="space-y-4">
                        <li><Link href="#" className="text-[#666666] hover:text-[#0C0407]">404 Not Found</Link></li>
                        <li><Link href="#" className="text-[#666666] hover:text-[#0C0407]">Password Protected</Link></li>
                        <li><Link href="#" className="text-[#666666] hover:text-[#0C0407]">CMS Page</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-6 text-[#0C0407]">Socials</h4>
                    <ul className="space-y-4">
                        <li><Link href="#" className="text-[#666666] hover:text-[#0C0407]">Twitter / X</Link></li>
                        <li><Link href="#" className="text-[#666666] hover:text-[#0C0407]">Instagram</Link></li>
                        <li><Link href="#" className="text-[#666666] hover:text-[#0C0407]">LinkedIn</Link></li>
                        <li><Link href="#" className="text-[#666666] hover:text-[#0C0407]">Dribbble</Link></li>
                    </ul>
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[#E5E5E5] text-sm text-[#CCCCCC]">
                <p>&copy; {new Date().getFullYear()} Hazel Lovino. All rights reserved.</p>
                <div className="flex gap-6 mt-4 md:mt-0">
                    <Link href="#">Privacy Policy</Link>
                    <Link href="#">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
}
