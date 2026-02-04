"use client";
import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="pt-32 pb-20 md:pt-48 md:pb-32 flex flex-col items-center">
            {/* Top Section: Main Headline */}
            <div className="text-center mb-20">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-lg md:text-xl font-medium text-[#0C0407] mb-6"
                >
                    Hello, I'm Hazel Lovino
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-5xl md:text-8xl lg:text-[140px] leading-[0.9] font-bold uppercase tracking-tighter text-[#0C0407] max-w-6xl mx-auto"
                >
                    Designer+ <br /> Developer
                </motion.h1>
            </div>

            {/* Bottom Section: Bio, Clients, and Portrait */}
            <div className="w-full max-w-[1400px] grid grid-cols-1 md:grid-cols-2 gap-12 items-end px-4 md:px-12">
                {/* Left Column */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col items-start"
                >
                    <p className="text-[#0C0407] text-lg md:text-xl leading-relaxed mb-10 max-w-lg">
                        A visionary Art Director based in San Francisco, showcasing a portfolio of visually stunning campaigns that blend artistry and innovation. Her work spans multiple mediums, from print to digital, demonstrating a keen eye for bold typography and striking imagery.
                    </p>

                    <a
                        href="#contact"
                        className="flex items-center gap-2 bg-[#0C0407] text-[#FFFFFF] px-8 py-4 rounded-full text-lg font-medium hover:bg-black transition-colors mb-20"
                    >
                        Contact Now <ArrowUpRight size={20} />
                    </a>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-[#0C0407] mb-6">Featured Clients</h4>
                        {/* Using the generated sprite/grid image for simplicity as per plan, styled to look clean */}
                        <div className="relative w-full max-w-lg h-48 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                            <Image
                                src="/client-logos.png"
                                alt="Featured Clients: Logoluxe, Auraicons, Graphicraft, Logolaze, Logozen, Designnest"
                                fill
                                className="object-contain object-left"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Right Column: Portrait */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="relative w-full aspect-[4/5] md:aspect-square bg-[#E5E5E5] rounded-tl-[100px] md:rounded-tl-[200px] overflow-hidden"
                >
                    <Image
                        src="/hazel-portrait.png"
                        alt="Hazel Lovino Portrait"
                        fill
                        className="object-cover"
                        priority
                    />
                </motion.div>
            </div>
        </section>
    );
}
