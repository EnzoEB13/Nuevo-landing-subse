import React from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import ContactBar from "./components/ContactBar.jsx";
import ClaimsSection from "./components/ClaimsSection.jsx";
import ComplaintProcess from "./components/ComplaintProcess.jsx";
import VideoTips from "./components/VideoTips.jsx";
import FacebookSection from "./components/FacebookSection.jsx";
import GallerySection from "./components/GallerySection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import Footer from "./components/Footer.jsx";
import FloatingActions from "./components/FloatingActions.jsx";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ContactBar />
        <ClaimsSection />
        <ComplaintProcess />
        <VideoTips />
        <FacebookSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}

export default App;
