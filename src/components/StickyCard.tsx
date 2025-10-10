'use client';

import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

interface StickyCardProps {
  sectionRef: React.RefObject<HTMLDivElement | null>;
}

export default function StickyCard({ sectionRef }: StickyCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Animation de la carte avec effet oblique au scroll
      gsap.fromTo(cardRef.current, 
        { 
          rotateZ: -6, 
          yPercent: 0, 
          opacity: 0.9,
          scale: 0.95
        }, 
        { 
          rotateZ: 0, 
          yPercent: 20, 
          opacity: 1,
          scale: 1,
          ease: "none", 
          scrollTrigger: { 
            trigger: sectionRef.current!, 
            start: "top bottom",    // la carte entre en scène 
            end: "bottom top",      // jusqu'à la fin de la section 
            scrub: true 
          } 
        } 
      );

      // Appliquer les effets 3D des images via GSAP au lieu de CSS
      const images = cardRef.current?.querySelectorAll('.stacked-image');
      if (images) {
        // Image 1 - Arrière-plan (transformations minimales pour éviter le rognage)
        gsap.set(images[0], {
          rotate: 2,
          x: 8,
          y: 8,
          z: -10
        });
        
        // Image 2 - Milieu (transformations minimales)
        gsap.set(images[1], {
          rotate: -1,
          x: 4,
          y: 4,
          z: -5
        });
        
        // Image 3 - Premier plan
        gsap.set(images[2], {
          rotate: 0.5,
          x: 0,
          y: 0,
          z: 0
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef]);

  return (
    <div className="flex items-start justify-center lg:justify-end">
      <div 
        ref={cardRef}
        className="sticky top-[10vh] w-full max-w-[600px] h-[600px] will-change-transform"
      >
        {/* Container pour l'effet 3D - perspective appliquée via GSAP */}
        <div className="relative w-full h-full p-8">
          {/* Image 1 - Arrière-plan */}
          <div 
            className="stacked-image absolute inset-0 shadow-2xl transition-all duration-300"
            style={{ 
              zIndex: 1,
              transformStyle: 'preserve-3d'
            }}
          >
            <img 
              src="/images/screen1.png" 
              alt="Screenshot 1" 
              className="w-full h-full object-cover rounded-lg border-2 border-gray-200"
            />
          </div>
          
          {/* Image 2 - Milieu */}
          <div 
            className="stacked-image absolute inset-0 shadow-xl transition-all duration-300"
            style={{ 
              zIndex: 2,
              transformStyle: 'preserve-3d'
            }}
          >
            <img 
              src="/images/screen2.png" 
              alt="Screenshot 2" 
              className="w-full h-full object-cover rounded-lg border-2 border-gray-200"
            />
          </div>
          
          {/* Image 3 - Premier plan */}
          <div 
            className="stacked-image absolute inset-0 shadow-2xl transition-all duration-300"
            style={{ 
              zIndex: 3,
              transformStyle: 'preserve-3d'
            }}
          >
            <img 
              src="/images/screen3.png" 
              alt="Screenshot 3" 
              className="w-full h-full object-cover rounded-lg border-2 border-gray-200"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
