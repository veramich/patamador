import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GetInTouch from "@/components/GetInTouch";
import Hero from "@/components/home/Hero";
import LatestProject from "@/components/LatestProject";
import CaseStudyList from "@/components/work/CaseStudyList";
import SectionBreak from "@/components/SectionBreak";
import { TechnicalSkills, PersonalSkills } from "@/components/about/Skills";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <section id="my-work" className="scroll-mt-24 py-16 md:py-20">
          <div className="container-page">
            <h2 className="text-center text-3xl md:text-4xl">My Work</h2>
            <CaseStudyList className="mt-12" />
          </div>
        </section>
        <SectionBreak className="py-8" />
        <TechnicalSkills />
        <SectionBreak className="py-8" />
        <PersonalSkills />
        <SectionBreak className="py-8" />
        <LatestProject />
        <GetInTouch />
      </main>
      <Footer />
    </>
  );
}
