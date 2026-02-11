import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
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

  const testimonials = [
    {
      name: 'Marie Dubois',
      role: 'Voyageuse de luxe',
      comment: 'Un séjour absolument exceptionnel! Le service est impeccable, les chambres sont magnifiques et l\'attention aux détails est remarquable. Je recommande vivement ELIA RESIDENCE.',
      rating: 5,
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    {
      name: 'Jean Martin',
      role: 'Entrepreneur',
      comment: 'J\'ai séjourné dans plusieurs hôtels de luxe, mais ELIA RESIDENCE se démarque vraiment. Le confort, l\'élégance et le professionnalisme du personnel sont incomparables.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    {
      name: 'Sophie Laurent',
      role: 'Architecte d\'intérieur',
      comment: 'Le design est tout simplement spectaculaire. Chaque espace respire le luxe et le raffinement. Une expérience inoubliable du début à la fin.',
      rating: 5,
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    {
      name: 'Pierre Rousseau',
      role: 'Consultant international',
      comment: 'Excellence à tous les niveaux. Les équipements sont de premier ordre et l\'emplacement est parfait. Je reviendrai sans aucun doute.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="temoignages" ref={sectionRef} className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md text-blue-200 rounded-full text-sm font-medium mb-4">
            TÉMOIGNAGES
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
            Ce que disent nos <span className="font-medium">Clients</span>
          </h2>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Des expériences exceptionnelles partagées par nos clients
          </p>
        </div>

        <div className={`max-w-4xl mx-auto transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 md:p-12">
            <Quote className="absolute top-8 left-8 text-blue-300 opacity-50" size={60} />

            <div className="relative z-10">
              <div className="flex items-center mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={24} />
                ))}
              </div>

              <p className="text-white text-xl md:text-2xl font-light leading-relaxed mb-8 italic">
                "{testimonials[currentIndex].comment}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-white/30"
                />
                <div>
                  <h4 className="text-white font-medium text-lg">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-blue-200">{testimonials[currentIndex].role}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-8">
              <button
                onClick={prevTestimonial}
                className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              >
                <ChevronLeft className="text-white" size={24} />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentIndex ? 'bg-white w-8' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              >
                <ChevronRight className="text-white" size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
