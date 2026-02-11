import { useEffect, useRef, useState } from 'react';
import { Award, Users, Clock } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="a-propos" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Luxury Hotel"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent"></div>
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-4">
              À PROPOS DE NOUS
            </div>
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
              Bienvenue à <span className="text-blue-600 font-medium">ELIA RESIDENCE</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Découvrez l'excellence du service hôtelier dans un cadre exceptionnel. ELIA RESIDENCE redéfinit
              le luxe avec des chambres élégantes, des équipements de classe mondiale et une hospitalité
              sans pareille.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Chaque détail a été pensé pour vous offrir une expérience inoubliable, alliant confort moderne
              et élégance intemporelle. Notre engagement est de faire de votre séjour un moment d'exception.
            </p>

            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="text-blue-600" size={32} />
                </div>
                <h4 className="text-2xl font-bold text-blue-600 mb-1">5★</h4>
                <p className="text-sm text-gray-600">Hôtel de luxe</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="text-blue-600" size={32} />
                </div>
                <h4 className="text-2xl font-bold text-blue-600 mb-1">15K+</h4>
                <p className="text-sm text-gray-600">Clients satisfaits</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="text-blue-600" size={32} />
                </div>
                <h4 className="text-2xl font-bold text-blue-600 mb-1">10+</h4>
                <p className="text-sm text-gray-600">Années d'excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
