import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Intro from "./components/Intro";
import { Skills, Stats } from "./components/Skills";
import Work from "./components/Work";
import About from "./components/About";
import { Contact, FloatingEmail } from "./components/Contact";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero stays pinned while the intro slides up over it. */}
        <div className="relative">
          <Hero />
          <Intro />
        </div>
        <Skills />
        <Stats />
        <Work />
        <About />
        <Contact />
      </main>
      <FloatingEmail />
    </>
  );
}
