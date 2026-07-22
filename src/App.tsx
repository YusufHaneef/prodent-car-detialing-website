import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { Services } from "./components/Services";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { Gallery } from "./components/Gallery";
import { Reviews } from "./components/Reviews";
import { Timeline } from "./components/Timeline";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { CustomCursor } from "./components/CustomCursor";
import { Preloader } from "./components/Preloader";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-brand/30 selection:text-white">
      <Preloader />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Reviews />
        <Timeline />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
