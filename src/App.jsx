import React, { useEffect } from 'react';
import Nav from './components/Nav/Nav';
import Hero from './components/Hero/Hero';
import Clients from './components/Clients/Clients';
import Platform from './components/Platform/Platform';
import AOS from './components/AOS/AOS';
import DashboardMockup from './components/DashboardMockup/DashboardMockup';
import PassengerProcessing from './components/PassengerProcessing/PassengerProcessing';
import Products from './components/Products/Products';
import Airports from './components/Airports/Airports';
import WhyAeroCloud from './components/WhyAeroCloud/WhyAeroCloud';
import Awards from './components/Awards/Awards';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer';
import Consent from './components/Consent/Consent';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08 }
    );

    document.querySelectorAll('.fade-up').forEach((el) => observer.observe(el));

    const handleScroll = () => {
      const nav = document.querySelector('nav');
      if (nav) {
        if (window.scrollY > 40) {
          nav.style.boxShadow = '0 1px 24px rgba(0,0,0,0.07)';
        } else {
          nav.style.boxShadow = 'none';
        }
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <Nav />
      <Hero />
      <Clients />
      <Platform />
      <AOS />
      <DashboardMockup />
      <PassengerProcessing />
      <Products />
      <Airports />
      <WhyAeroCloud />
      <Awards />
      <CTA />
      <Footer />
      <Consent />
    </>
  );
}

export default App;
