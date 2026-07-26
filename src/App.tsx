import Navbar from "@/components/layout/Navbar";
import { Hero } from "@/components/section/HeroSection";
import { SkillsSection } from "@/components/section/SkillSection";
import { AboutSection } from "@/components/section/AboutSection";
import { ServicesSection } from "@/components/section/ServicesSection";
import "./App.css";

function App() {
  return (
    <>
      <div className="bg-background mx-4">
        <Navbar />
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ServicesSection />
      </div>
    </>
  );
}

export default App;
