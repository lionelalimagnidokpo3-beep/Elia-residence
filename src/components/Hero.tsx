import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="accueil" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      ></div>

      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-800/70 to-blue-900/80"></div>

      <div className="relative z-10 text-center text-white px-4 animate-fadeIn">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-widest mb-4 animate-slideDown">
            ELIA RESIDENCE
          </h1>
          <div className="w-24 h-1 bg-blue-300 mx-auto mb-6"></div>
          <p className="text-xl md:text-3xl font-light tracking-wide animate-slideUp">
            Vivre le luxe et le confort
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 animate-fadeInUp">
          <button
            onClick={() => scrollToSection('reservation')}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium uppercase tracking-wide rounded-lg transform hover:scale-105 transition-all duration-300 shadow-xl"
          >
            Réservez dès maintenant
          </button>
          <button
            onClick={() => scrollToSection('chambres')}
            className="px-8 py-4 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white font-medium uppercase tracking-wide rounded-lg border-2 border-white transform hover:scale-105 transition-all duration-300"
          >
            Explorer des chambres
          </button>
        </div>
      </div>

      <button
        onClick={() => scrollToSection('a-propos')}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce cursor-pointer"
      >
        <ChevronDown size={40} />
      </button>
    </section>
  );
};

export default Hero;
