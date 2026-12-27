import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { db } from "@/lib/db";

// Server component: reads straight from the demo database
export default function Home() {
  const skills = db.skills.findAll();
  const projects = db.projects.findAll();
  const services = db.services.findAll();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Services services={services} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
