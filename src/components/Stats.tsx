import { useEffect, useRef, useState } from 'react';
import { Building2, BedDouble, MapPin, Sparkles } from 'lucide-react';

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState({ rooms: 0, suites: 0, locations: 0, services: 0 });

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

  useEffect(() => {
    if (isVisible) {
      const duration = 2000;
      const targets = { rooms: 120, suites: 45, locations: 3, services: 50 };
      const steps = 60;
      const interval = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setCounts({
          rooms: Math.floor(targets.rooms * progress),
          suites: Math.floor(targets.suites * progress),
          locations: Math.floor(targets.locations * progress),
          services: Math.floor(targets.services * progress),
        });

        if (currentStep >= steps) {
          clearInterval(timer);
          setCounts(targets);
        }
      }, interval);

      return () => clearInterval(timer);
    }
  }, [isVisible]);

  const stats = [
    { icon: BedDouble, value: counts.rooms, label: 'Chambres de luxe', suffix: '+' },
    { icon: Building2, value: counts.suites, label: 'Suites premium', suffix: '+' },
    { icon: MapPin, value: counts.locations, label: 'Emplacements', suffix: '' },
    { icon: Sparkles, value: counts.services, label: 'Services exclusifs', suffix: '+' },
  ];

  return (
    <section ref={sectionRef} className="py-16 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="text-blue-300" size={32} />
              </div>
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">
                {stat.value}{stat.suffix}
              </h3>
              <p className="text-blue-200 text-sm md:text-base font-light">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
