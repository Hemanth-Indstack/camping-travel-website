import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import IconGrid from "./components/IconGrid";
import Features from "./components/Features";
import Gallery from "./components/Gallery";
import GetawayGrid from "./components/GetawayGrid";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <Navbar />

      <Hero />
      <IconGrid />
      <Features />
      <Gallery />
      {/* 🔴 THIS WAS MISSING */}
      <GetawayGrid />

      <Contact />
    </>
  );
}
