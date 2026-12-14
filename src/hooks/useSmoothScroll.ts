import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Variable global para acceder a la instancia de Lenis
let lenisInstance: Lenis | null = null;

// Función auxiliar para hacer scroll a una sección con offset del header
export const scrollToSection = (sectionId: string) => {
  // Buscar primero el anchor específico, luego la sección
  const cleanId = sectionId.replace('#', '');
  const anchor = document.getElementById(`${cleanId}-anchor`);
  const element = anchor || document.getElementById(cleanId);
  
  if (element && lenisInstance) {
    const header = document.getElementById('header');
    const headerHeight = header ? header.offsetHeight + 40 : 140; // altura del header + padding extra
    
    lenisInstance.scrollTo(element, {
      offset: -headerHeight,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  }
};

export const useSmoothScroll = () => {
  useEffect(() => {
    // 1. Configuración de Lenis
    const lenis = new Lenis({
      duration: 1.2, // Duración de la inercia (1.2s es el estándar "sedoso")
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing exponencial
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    // Guardar la instancia globalmente
    lenisInstance = lenis;
    // Exponer en window para que otros componentes puedan pausarlo
    window.__portfolioLenis = lenis;

    // 2. Sincronización Lenis <-> ScrollTrigger
    // Cada vez que Lenis hace scroll, le avisa a ScrollTrigger para que actualice posiciones
    lenis.on('scroll', ScrollTrigger.update);

    // 3. Integración en el Ticker de GSAP
    // Esto es CRUCIAL: Usamos el reloj de GSAP para mover a Lenis.
    // Así evitamos tener dos requestAnimationFrame corriendo desfasados.
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000); // Lenis requiere tiempo en milisegundos
    });

    // 4. Ajuste de Lag para evitar saltos en cargas pesadas
    gsap.ticker.lagSmoothing(0);

    // 5. Manejar navegación con hash desde otras páginas
    const handleHashNavigation = () => {
      const hash = window.location.hash;
      if (hash) {
        // Esperar un momento para que el DOM esté listo
        setTimeout(() => {
          scrollToSection(hash);
        }, 100);
      }
    };

    // Ejecutar al montar si hay hash en la URL
    handleHashNavigation();

    // Limpieza al desmontar
    return () => {
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
      lenis.destroy();
      lenisInstance = null;
      window.__portfolioLenis = null;
    };
  }, []);
};

