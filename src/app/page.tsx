
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Stats from "@/components/Stats";
import Reviews from "@/components/Reviews";
import Articles from "@/components/Articles";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F9F9F9] text-[#0C0407]">
      <Navbar />
      <div className="px-4 md:px-12 max-w-[1400px] mx-auto">
        <Hero />
        <Services />
        <Projects />
        <Experience />
        <Stats />
        <Reviews />
        <Articles />
        <Footer />
      </div>
    </main>
  );
}
