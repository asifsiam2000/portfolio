import TopAppBar from "@/components/TopAppBar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BottomNavBar from "@/components/BottomNavBar";
import CursorGlow from "@/components/CursorGlow";

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <CursorGlow />
      <TopAppBar />
      <main className="pt-24 pb-32 relative z-10">
        <Hero />
        <Skills />
        <Projects />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
      <BottomNavBar />
    </div>
  );
}
