import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">ELIA RESIDENCE</h3>
            <p className="text-blue-200 leading-relaxed mb-4">
              Découvrez l'excellence du service hôtelier dans un cadre exceptionnel où luxe et confort se rencontrent.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-4">Liens rapides</h4>
            <ul className="space-y-2 text-blue-200">
              <li>
                <a href="#accueil" className="hover:text-white transition-colors">Accueil</a>
              </li>
              <li>
                <a href="#a-propos" className="hover:text-white transition-colors">À propos</a>
              </li>
              <li>
                <a href="#chambres" className="hover:text-white transition-colors">Chambres</a>
              </li>
              <li>
                <a href="#reservation" className="hover:text-white transition-colors">Réservation</a>
              </li>
              <li>
                <a href="#galerie" className="hover:text-white transition-colors">Galerie</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-4">Services</h4>
            <ul className="space-y-2 text-blue-200">
              <li>Restaurant gastronomique</li>
              <li>Spa & Bien-être</li>
              <li>Salle de fitness</li>
              <li>Piscine intérieure</li>
              <li>Service de conciergerie</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-4">Contact</h4>
            <ul className="space-y-4 text-blue-200">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="flex-shrink-0 mt-1" />
                <span>123 Avenue des Champs-Élysées, 75008 Paris, France</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} />
                <a href="tel:+33123456789" className="hover:text-white transition-colors">
                  +33 1 23 45 67 89
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} />
                <a href="mailto:contact@eliaresidence.com" className="hover:text-white transition-colors">
                  contact@eliaresidence.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-blue-200 text-sm">
              © 2026 ELIA RESIDENCE. Tous droits réservés.
            </p>
            <div className="flex gap-6 text-sm text-blue-200">
              <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
              <a href="#" className="hover:text-white transition-colors">Conditions d'utilisation</a>
              <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
