import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import AboutHero from "../../components/about/AboutHero";
import Journey from "../../components/about/Journey";
import Pathways from "../../components/about/Pathways";
import WhyFebmous from "../../components/about/WhyFebmous";
import CampusGallery from "../../components/about/CampusGallery";

export default function AboutPage() {
  return (
    <main style={{ background: "#FAFAF8", minHeight: "100vh" }}>
      <Navbar />
      <AboutHero />
      <Journey />
      <Pathways />
      <WhyFebmous />
      <CampusGallery />
      <Footer />
    </main>
  );
}
