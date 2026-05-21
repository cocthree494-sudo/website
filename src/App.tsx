import { useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import Stats from './components/Stats';
import Portfolio from './components/Portfolio';
import MidCTA from './components/MidCTA';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import TechStack from './components/TechStack';
import About from './components/About';
import FAQ from './components/FAQ';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingElements from './components/FloatingElements';

function AppContent() {
  useEffect(() => {
    // Initialize scroll reveal for elements already in view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all scroll-reveal elements
    setTimeout(() => {
      document.querySelectorAll('.scroll-reveal').forEach((el) => {
        observer.observe(el);
      });
    }, 2200); // After preloader

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Preloader />

      {/* Gradient mesh background */}
      <div className="gradient-mesh" aria-hidden="true">
        <div className="mesh-blob mesh-blob-1" />
        <div className="mesh-blob mesh-blob-2" />
        <div className="mesh-blob mesh-blob-3" />
      </div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <TrustedBy />
          <Services />
          <HowItWorks />
          <Stats />
          <Portfolio />
          <MidCTA />
          <Pricing />
          <Testimonials />
          <TechStack />
          <About />
          <FAQ />
          <Booking />
          <Contact />
        </main>
        <Footer />
      </div>

      <FloatingElements />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
