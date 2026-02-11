import { useEffect, useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Rooms from './components/Rooms';
import Booking from './components/Booking';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Stats from './components/Stats';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 flex items-center justify-center z-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-white text-2xl font-light tracking-widest">ELIA RESIDENCE</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-hidden">
      <Navigation />
      <Hero />
      <About />
      <Stats />
      <Rooms />
      <Booking />
      <Gallery />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
