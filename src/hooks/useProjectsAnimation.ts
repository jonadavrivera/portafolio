import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useProjectsAnimation() {
  const proyectosSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = proyectosSectionRef.current;
    const isMobile = window.innerWidth < 768;

    if (!section) return;

    const ctx = gsap.context(() => {
      
      if (!isMobile) {
        // --- DESKTOP: PARALLAX SLIDE STACK ---
        const slides = gsap.utils.toArray('.desktop-slide') as HTMLElement[];
        
        // Inicialmente, las diapositivas (menos la primera) están fuera de pantalla a la derecha
        slides.forEach((slide, i) => {
          if (i !== 0) {
            gsap.set(slide, { xPercent: 100 });
          }
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            pin: true,
            start: "top top",
            end: () => `+=${slides.length * 100}%`, 
            scrub: 1,
            invalidateOnRefresh: true,
          }
        });

        slides.forEach((slide, i) => {
          if (i === 0) return;

          const prevSlide = slides[i - 1];

          // 1. La diapositiva ANTERIOR se aleja
          tl.to(prevSlide, {
            xPercent: -25,
            scale: 0.9,
            opacity: 0,
            ease: "none"
          }, `transition_${i}`);

          // 2. La NUEVA diapositiva entra (arrastrando consigo la imagen y el botón)
          tl.to(slide, {
            xPercent: 0,
            ease: "none"
          }, `transition_${i}`);

          // 3. ANIMACIONES INTERNAS (Solo textos e imagen)
          const img = slide.querySelector('.project-img');
          const texts = slide.querySelectorAll('.text-anim');

          // Paneo sutil en la imagen, ya está visible, solo se acomoda
          if (img) {
            tl.fromTo(img, 
              { scale: 1.2, xPercent: 10 }, 
              { scale: 1, xPercent: 0, ease: "power2.out" }, 
              `transition_${i}`
            );
          }

          // Los textos se revelan en cascada después de que la diapositiva ha entrado un poco
          if (texts.length > 0) {
            tl.fromTo(texts, 
              { y: 50, opacity: 0 }, 
              { y: 0, opacity: 1, stagger: 0.08, ease: "power2.out" }, 
              `transition_${i}+=0.15`
            );
          }
        });

      } else {
        // --- MÓVIL: FADE & SLIDE UP SIMPLE ---
        const mobileProjects = gsap.utils.toArray('.mobile-project') as HTMLElement[];
        
        mobileProjects.forEach((proj) => {
          gsap.to(proj, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: proj,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          });
        });
      }

    }, section);

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      ctx.revert();
    };
  }, []);

  return { proyectosSectionRef };
}