import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReadyToChat from "@/components/ReadyToChat";
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Steps from "@/components/home/Steps";
import Reviews from "@/components/home/Reviews";
import LatestProject from "@/components/LatestProject";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <Services />
        <Steps />
        <Reviews />
        <LatestProject />
        <ReadyToChat />
      </main>
      <Footer />
    </>
  );
}
