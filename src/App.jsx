import React from 'react';
import Hero from './components/Hero';
import Principles from './components/Principles';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <Hero />
      <Principles />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
