import Hero from "@/app/components/Hero";
import ProjectGrid from "@/app/components/ProjectGrid";
import ContactSection from "@/app/components/ContactSection";
import Navbar from "@/app/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <ProjectGrid />
      <ContactSection />
    </main>
  );
}