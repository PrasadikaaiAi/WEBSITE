import React from 'react';
import Navbar from '../components/Navbar';
import ScrollVideoHero from '../components/ScrollVideoHero';
import Footer from '../components/Footer';

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main>
        <ScrollVideoHero />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
