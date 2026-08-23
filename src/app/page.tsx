import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Expertise } from "@/components/sections/Expertise";
import { Projects } from "@/components/sections/Projects";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Rawan Albalushi | Software Quality Assurance Engineer",
  description:
    "Personal brand website of Rawan Albalushi — Software Quality Assurance Engineer and Software Engineer specializing in quality assurance, web and mobile development, and systems analysis.",
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Expertise />
        <Projects />
        <CaseStudies />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
