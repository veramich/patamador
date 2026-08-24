import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GetInTouch from "@/components/GetInTouch";
import Hero from "@/components/home/Hero";
import LatestProject from "@/components/LatestProject";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <LatestProject />
        <GetInTouch />
      </main>
      <Footer />
    </>
  );
}
