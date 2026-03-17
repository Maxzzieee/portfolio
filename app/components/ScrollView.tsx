import Hero from "./sections/Hero";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import Testimonials from "./sections/Testimonials";

export default function ScrollView() {
  return (
    <main className="pt-16">
      <Hero />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Testimonials />
      <Contact />
    </main>
  );
}
