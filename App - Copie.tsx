import React, { useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import Blog from './components/Blog';
import Footer from './components/Footer';

// Define window interface to avoid TS error for AOS global
declare global {
  interface Window {
    AOS: any;
  }
}

const App: React.FC = () => {
  useEffect(() => {
    // Initialize AOS animation library
    // Checking if AOS is available on window (loaded via script tag in index.html)
    if (window.AOS) {
      window.AOS.init({
        once: true, // Whether animation should happen only once - while scrolling down
        duration: 800, // Duration of animation in milliseconds
        offset: 100, // Offset (in px) from the original trigger point
        easing: 'ease-out-cubic',
      });
    }
  }, []);

  return (
    <div className="font-cairo min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow">
        <Hero />
        <Services />
        <Blog />
      </main>
      <Footer />
    </div>
  );
};

export default App;