'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import HeroSection from '@/components/HeroSection';
import StickyCard from '@/components/StickyCard';

// Enregistrer le plugin ScrollTrigger
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full bg-white">
      {/* Soft Blue Radial Background */}
      <div 
        className="fixed inset-0 z-0" 
        style={{ 
          background: "#ffffff", 
          backgroundImage: `
            radial-gradient(circle at top center, rgba(59, 130, 246, 0.5), transparent 70%)
          `, 
        }} 
      />
      
      {/* Content Container */}
      <div className="relative z-10">
        {/* Section Hero avec Grid Layout */}
        <section 
          ref={sectionRef}
          className="min-h-[200vh] grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 max-w-7xl mx-auto"
        >
          {/* Colonne Texte */}
          <HeroSection />
          
          {/* Colonne Carte - Position Sticky */}
          <StickyCard sectionRef={sectionRef} />
        </section>
        
        {/* Section d'espacement pour démontrer le défilement */}
        <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-b from-transparent to-gray-50">
          <div className="text-center space-y-6 p-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Effet Sticky + GSAP en Action
            </h2>
            <p className="text-lg text-gray-600 max-w-md mx-auto">
              La carte reste collée au viewport pendant que le texte défile, 
              avec une animation fluide gérée par GSAP ScrollTrigger.
            </p>
            <div className="w-12 h-12 mx-auto animate-bounce">
              <svg className="w-full h-full text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>

        {/* Section supplémentaire */}
        <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
          <div className="text-center space-y-6 p-8 max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-800">
              Performance et Simplicité
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Cette nouvelle approche combine <code className="bg-gray-200 px-2 py-1 rounded">position: sticky</code> 
              pour le comportement de suivi automatique avec GSAP ScrollTrigger pour les animations fluides. 
              Le résultat : moins de JavaScript, plus de performance, et un code plus maintenable.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-semibold text-gray-800 mb-2">CSS Natif</h3>
                <p className="text-gray-600 text-sm">Position sticky gérée par le navigateur</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-semibold text-gray-800 mb-2">GSAP Optimisé</h3>
                <p className="text-gray-600 text-sm">Animations GPU avec ScrollTrigger</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-semibold text-gray-800 mb-2">Code Propre</h3>
                <p className="text-gray-600 text-sm">Séparation claire des responsabilités</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
