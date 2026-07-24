import React from "react";
import Navbar from "../components/navbar";
import HeroSection from "../components/herosection";
import Features from "../components/features";
import About from "../components/about";
import Contact from "../components/contact";
import Footer from "../components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <Features />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
