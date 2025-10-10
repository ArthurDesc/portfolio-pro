'use client';

import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';

interface HeroSectionProps {
  onTextAnimation?: () => void;
}

export default function HeroSection({ onTextAnimation }: HeroSectionProps) {
  useLayoutEffect(() => {
    // Animation d'entrée pour le texte
    gsap.from(".text-content", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
      onComplete: onTextAnimation
    });
  }, [onTextAnimation]);

  return (
    <div className="flex flex-col justify-center space-y-8">
      {/* Header avec avatar */}
      <div className="text-content">
        <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 text-2xl font-bold mb-6">
          IMG
        </div>
      </div>
      
      {/* Titre principal */}
      <h1 className="text-content text-4xl md:text-5xl font-bold text-gray-800 mb-4">
        Maintenance & Landing-Page Web.
      </h1>
      
      {/* Sous-titre */}
      <p className="text-content text-xl text-gray-600 max-w-2xl">
        Votre site, à jour et performant. Je m&apos;en occupe.
      </p>

      {/* Contenu additionnel pour démontrer le scroll */}
      <div className="text-content space-y-6 mt-12">
        <h2 className="text-2xl font-semibold text-gray-800">
          Services Proposés
        </h2>
        <ul className="space-y-4 text-gray-600">
          <li className="flex items-start">
            <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
            Maintenance technique et sécurité
          </li>
          <li className="flex items-start">
            <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
            Optimisation des performances
          </li>
          <li className="flex items-start">
            <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
            Design responsive et moderne
          </li>
          <li className="flex items-start">
            <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
            Intégration d'outils analytics
          </li>
        </ul>
      </div>

      <div className="text-content space-y-6 mt-12">
        <h2 className="text-2xl font-semibold text-gray-800">
          Pourquoi Choisir Nos Services ?
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Avec plus de 5 ans d'expérience dans le développement web, 
          nous garantissons un service professionnel et des résultats 
          mesurables pour votre présence en ligne.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Notre approche combine les meilleures pratiques techniques 
          avec une attention particulière à l'expérience utilisateur 
          et aux performances.
        </p>
      </div>
    </div>
  );
}
