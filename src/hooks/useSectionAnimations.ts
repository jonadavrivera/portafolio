import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useExperienceAnimation() {
  const experienciaTitleRef = useRef<HTMLHeadingElement>(null);
  const experienciaCardRef = useRef<HTMLDivElement>(null);
  const experienciaLeftRef = useRef<HTMLDivElement>(null);
  const experienciaRightRef = useRef<HTMLDivElement>(null);
  const experienciaFreelanceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elementsToSet = [
        experienciaTitleRef.current,
        experienciaCardRef.current,
        experienciaLeftRef.current,
        experienciaRightRef.current,
        experienciaFreelanceRef.current
      ].filter(Boolean);

      // Solo preparamos opacidad
      gsap.set(elementsToSet, {
        opacity: 0,
        willChange: "opacity" 
      });

      const animateFade = (element: Element | null) => {
        if (!element) return;
        gsap.to(element, {
          opacity: 1,
          duration: 1.2, // Un poco más lento para que el fade sea muy suave
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: element,
            start: 'top 85%', // Se activa cuando el elemento asoma un 15%
            // play (al bajar) | reverse (al salir por arriba) | play (al volver a entrar) | reverse (al salir por abajo)
            toggleActions: 'play reverse play reverse', 
          },
        });
      };

      elementsToSet.forEach(el => animateFade(el));
    });

    return () => ctx.revert();
  }, []);

  return {
    experienciaTitleRef,
    experienciaCardRef,
    experienciaLeftRef,
    experienciaRightRef,
    experienciaFreelanceRef,
  };
}

export function useCareerAnimation() {
  const estudiosTitleRef = useRef<HTMLHeadingElement>(null);
  const estudiosDescriptionRef = useRef<HTMLParagraphElement>(null);
  const cardMaestriaRef = useRef<HTMLDivElement>(null);
  const cardCertificadoRef = useRef<HTMLDivElement>(null);
  const cardIngenieriaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = [
        estudiosTitleRef.current,
        estudiosDescriptionRef.current,
        cardMaestriaRef.current,
        cardCertificadoRef.current,
        cardIngenieriaRef.current
      ].filter(Boolean);

      // Set inicial optimizado al máximo
      gsap.set(elements, {
        opacity: 0,
        willChange: "opacity"
      });

      // Simple Fade in/out
      elements.forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          duration: 1.2,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return {
    estudiosTitleRef,
    estudiosDescriptionRef,
    cardMaestriaRef,
    cardCertificadoRef,
    cardIngenieriaRef,
  };
}