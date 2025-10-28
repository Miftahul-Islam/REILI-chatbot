
import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Footer from '../components/Footer';

const LandingPage: React.FC = () => {
  return (
    <div className="bg-[#050505] text-gray-200 font-sans">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          {/* Starfield background */}
          <div className="absolute inset-0 opacity-50" style={{
              backgroundImage: `
                radial-gradient(circle at 10% 20%, #ffffff0a 1px, transparent 1px),
                radial-gradient(circle at 80% 30%, #ffffff0a 1px, transparent 1px),
                radial-gradient(circle at 30% 70%, #ffffff0a 1px, transparent 1px),
                radial-gradient(circle at 90% 80%, #ffffff0a 1px, transparent 1px)
              `,
              backgroundSize: '300px 300px',
          }}></div>
      </div>
      
      <main className="relative z-10">
        <Header />
        <Hero />
        <Features />
        <Footer />
      </main>
    </div>
  );
};

export default LandingPage;
