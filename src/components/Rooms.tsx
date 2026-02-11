import { useEffect, useRef, useState } from 'react';
import { Users, Maximize, Wifi, Coffee } from 'lucide-react';

const Rooms = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const rooms = [
    {
      title: 'Suite Royale',
      description: 'Luxe absolu avec vue panoramique sur la ville',
      price: 450,
      image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
      size: '65m²',
      guests: 2,
    },
    {
      title: 'Chambre Deluxe',
      description: 'Élégance et confort dans un cadre raffiné',
      price: 280,
      image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
      size: '45m²',
      guests: 2,
    },
    {
      title: 'Suite Présidentielle',
      description: 'Le summum du luxe et de l\'exclusivité',
      price: 750,
      image: 'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=800',
      size: '120m²',
      guests: 4,
    },
    {
      title: 'Chambre Exécutive',
      description: 'Parfaite pour les voyageurs d\'affaires exigeants',
      price: 320,
      image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800',
      size: '50m²',
      guests: 2,
    },
    {
      title: 'Suite Familiale',
      description: 'Espace généreux pour toute la famille',
      price: 520,
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
      size: '85m²',
      guests: 4,
    },
    {
      title: 'Penthouse Privé',
      description: 'Luxe inégalé avec terrasse privée',
      price: 950,
      image: 'https://images.pexels.com/photos/1838554/pexels-photo-1838554.jpeg?auto=compress&cs=tinysrgb&w=800',
      size: '150m²',
      guests: 6,
    },
  ];

  const scrollToBooking = () => {
    const element = document.getElementById('reservation');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="chambres" ref={sectionRef} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-4">
            NOS CHAMBRES
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">
            Chambres & <span className="text-blue-600 font-medium">Suites</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Découvrez nos chambres luxueuses, conçues pour votre confort absolu
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <div
              key={index}
              className={`group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-full font-medium">
                  {room.price}€/nuit
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-medium text-gray-900 mb-2">{room.title}</h3>
                <p className="text-gray-600 mb-4">{room.description}</p>

                <div className="flex items-center gap-4 mb-6 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Maximize size={16} />
                    <span>{room.size}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    <span>{room.guests} personnes</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-6 text-gray-400">
                  <Wifi size={18} />
                  <Coffee size={18} />
                  <span className="text-sm">Et plus encore...</span>
                </div>

                <button
                  onClick={scrollToBooking}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-300"
                >
                  Réserver maintenant
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
