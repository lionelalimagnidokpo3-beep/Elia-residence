import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white shadow-lg py-2'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className={`text-2xl md:text-3xl font-bold tracking-wider transition-colors ${
                isScrolled ? 'text-blue-900' : 'text-white'
              }`}>
                ELIA <span className={isScrolled ? 'text-blue-600' : 'text-blue-300'}>RESIDENCE</span>
              </div>
            </div>

            <div className="hidden lg:flex items-center space-x-8">
              {['accueil', 'a-propos', 'chambres', 'reservation', 'galerie', 'temoignages'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`text-sm font-medium uppercase tracking-wide transition-all hover:scale-105 ${
                    isScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-blue-300'
                  }`}
                >
                  {item.replace('-', ' ')}
                </button>
              ))}
            </div>

            <div className="hidden lg:flex items-center space-x-4">
              <a href="tel:+33123456789" className={`flex items-center space-x-2 ${
                isScrolled ? 'text-blue-600' : 'text-white'
              }`}>
                <Phone size={18} />
                <span className="text-sm">+33 1 23 45 67 89</span>
              </a>
            </div>

            <button
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className={isScrolled ? 'text-blue-900' : 'text-white'} size={28} />
              ) : (
                <Menu className={isScrolled ? 'text-blue-900' : 'text-white'} size={28} />
              )}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 z-40 transform transition-transform duration-500 lg:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {['accueil', 'a-propos', 'chambres', 'reservation', 'galerie', 'temoignages'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="text-white text-2xl font-light uppercase tracking-widest hover:text-blue-300 transition-colors"
            >
              {item.replace('-', ' ')}
            </button>
          ))}
          <div className="flex flex-col items-center space-y-4 mt-8">
            <a href="tel:+33123456789" className="flex items-center space-x-2 text-white">
              <Phone size={20} />
              <span>+33 1 23 45 67 89</span>
            </a>
            <a href="mailto:contact@eliaresidence.com" className="flex items-center space-x-2 text-white">
              <Mail size={20} />
              <span>contact@eliaresidence.com</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
