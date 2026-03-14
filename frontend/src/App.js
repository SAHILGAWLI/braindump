import "@/App.css";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemValue from "@/components/ProblemValue";
import LifeAreas from "@/components/LifeAreas";
import MarqueeSection from "@/components/MarqueeSection";
import Process from "@/components/Process";
import Plans from "@/components/Plans";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <Hero />
      <ProblemValue />
      <LifeAreas />
      <MarqueeSection />
      <Process />
      <MarqueeSection />
      <Plans />
      <MarqueeSection />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;
