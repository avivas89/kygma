'use client';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Benefits from './components/Benefits';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import CallToAction from './components/CallToAction';
import Contact from './components/Contact';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div id="inicio">
        <Hero />
      </div>
      <div id="servicios">
        <Services />
      </div>
      <div id="beneficios">
        <Benefits />
      </div>
      <div id="portafolio">
        <Portfolio />
      </div>
      <div id="testimonios">
        <Testimonials />
      </div>
      <CallToAction />
      <div id="contacto">
        <Contact />
      </div>
    </div>
  );
}