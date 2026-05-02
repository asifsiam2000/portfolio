import TopAppBar from "@/components/TopAppBar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Services from "@/components/Services";
import BottomNavBar from "@/components/BottomNavBar";

export default function Home() {
  return (
    <div className="min-h-screen">
      <TopAppBar />
      <main className="pt-24 pb-32">
        <Hero />
        <Skills />
        <Stats />
        <About />
        <Services />
      </main>
      <BottomNavBar />
    </div>
  );
}
