import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface HeroRefs {
  containerRef: React.RefObject<HTMLElement>;
  titleRef: React.RefObject<HTMLElement>;
  windowRef: React.RefObject<HTMLElement>;
  contentRef: React.RefObject<HTMLElement>;
  extraContentRef: React.RefObject<HTMLElement>;
  pathTextRef: React.RefObject<HTMLElement>;
}

export function useModernHeroAnimation({
  containerRef,
  titleRef,
  windowRef,
  contentRef,
  extraContentRef,
  pathTextRef,
}: HeroRefs) {
  
  useLayoutEffect(() => {
    // === RESIZE LISTENER FUERA DEL CONTEXTO ===
    // let resizeTimer: NodeJS.Timeout;
    const handleResize = () => {
       setTimeout(() => {
        ScrollTrigger.refresh();
      }, 250);
    };

    const ctx = gsap.context(() => {
      if (!containerRef.current || !windowRef.current || !contentRef.current || !extraContentRef.current) return;

      const calculateDimensions = () => {
        const isMobile = window.innerWidth < 768;
        const headerBarHeight = 48;
        const maxVisibleHeight = window.innerHeight * (isMobile ? 0.75 : 0.83);

        // === MEDIDAS VISTA 1 (Compacta) ===
        const v1ContentHeight = contentRef.current!.scrollHeight;
        const v1WindowHeight = Math.min(v1ContentHeight + headerBarHeight, maxVisibleHeight);
        const v1ContentOverflow = Math.max(0, v1ContentHeight - (v1WindowHeight - headerBarHeight));

        // === MEDIDAS VISTA 2 (Expandida) ===
        // Temporalmente hacemos visible el contenido 2 para medirlo
        const prevStyles = extraContentRef.current!.style.cssText;
        gsap.set(extraContentRef.current, { 
          display: "block", 
          position: "absolute", 
          visibility: "hidden",
          opacity: 1,
          width: "100%"
        });
        
        const v2ContentHeight = extraContentRef.current!.scrollHeight;
        extraContentRef.current!.style.cssText = prevStyles;
        
        // Altura de la ventana expandida (limitada al viewport)
        const v2WindowHeight = Math.min(v2ContentHeight + headerBarHeight, maxVisibleHeight);
        
        // Si el contenido excede la ventana, necesitamos scroll interno
        const contentOverflow = Math.max(0, v2ContentHeight - (v2WindowHeight - headerBarHeight));
        
        // Duración base de la animación (sin scroll interno)
        const baseDuration = 1500;
        
        // Duración adicional proporcional al contenido que necesita scroll
        // Cada 100px de contenido extra = 300px de scroll adicional
        const overflowScrollFactor = 3;
        const extraScrollDuration = (v1ContentOverflow + contentOverflow) * overflowScrollFactor;
        
        const totalScrollDuration = baseDuration + extraScrollDuration;
        
        return {
          v1WindowHeight,
          v1ContentOverflow,
          v2WindowHeight,
          v2ContentHeight,
          contentOverflow,
          totalScrollDuration,
          isMobile
        };
      };

      let dims = calculateDimensions();
      
      // === SETUP INICIAL ===
      const initialHeight = dims.isMobile ? dims.v2WindowHeight : dims.v1WindowHeight;
      const initialWidth = dims.isMobile ? "95vw" : "85%";
      
      gsap.set(windowRef.current, { 
        height: initialHeight,
        width: initialWidth 
      });
      gsap.set(extraContentRef.current, { autoAlpha: 0, display: "none" });
      gsap.set(contentRef.current, { autoAlpha: 1, scale: 1, y: 0 });

      // === TIMELINE PRINCIPAL ===
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: () => `+=${dims.totalScrollDuration}`,
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => {
            dims = calculateDimensions();
          }
        },
      });

      // Agregar event listener para resize
      window.addEventListener('resize', handleResize);

      // === LABELS DE LA TIMELINE ===
      tl.addLabel("start", 0)
        .addLabel("transition", 0.15)
        .addLabel("contentScroll", 0.30)
        .addLabel("end", 0.90);

      // === 1. FADE OUT TÍTULO DE FONDO ===
      tl.to(titleRef.current, {
        y: -80,
        autoAlpha: 0,
        duration: 0.2,
        ease: "power2.in"
      }, "start");

      // === 1.1 SCROLL INTERNO VISTA 1 ===
      if (dims.v1ContentOverflow > 0) {
        tl.to(contentRef.current, {
          y: -dims.v1ContentOverflow,
          duration: 0.2,
          ease: "none"
        }, "start+=0.05");
      }

      // === 2. EXPANSIÓN DE VENTANA (SOLO DESKTOP) ===
      if (!dims.isMobile) {
        // Primero un ligero scale del contenido para centrarlo mejor
        tl.to(contentRef.current, {
          scale: 0.95,
          duration: 0.12,
          ease: "power2.inOut",
        }, "start");
        
        // Luego expandir la ventana
        tl.to(windowRef.current, {
          width: "92vw",
          maxWidth: "1280px", // Limitar al max-w-7xl
          height: dims.v2WindowHeight,
          duration: 0.20,
          ease: "power2.inOut",
        }, "start+=0.08");
      }

      // === 3. TRANSICIÓN DE CONTENIDO ===
      if (dims.isMobile) {
        // MOBILE: Transición rápida y limpia sin blur
        tl.to(contentRef.current, {
          autoAlpha: 0,
          x: -30,
          duration: 0.10,
          ease: "power2.in"
        }, "transition");

        // Flash del borde (efecto terminal)
        tl.to(windowRef.current, {
          borderColor: "rgba(255, 152, 0, 0.4)",
          duration: 0.04,
          yoyo: true,
          repeat: 1
        }, "transition+=0.08");

        // Preparar contenido 2
        tl.set(extraContentRef.current, { 
          display: "block",
          y: 0
        }, "transition+=0.12");

        // Entrada rápida del contenido 2
        tl.fromTo(extraContentRef.current, 
          { autoAlpha: 0, x: 30 },
          { 
            autoAlpha: 1,
            x: 0,
            duration: 0.12,
            ease: "power2.out"
          }, 
          "transition+=0.12"
        );

        // Restaurar borde
        tl.to(windowRef.current, {
          borderColor: "rgba(255, 255, 255, 0.1)",
          duration: 0.08
        }, "transition+=0.18");
        
      } else {
        // DESKTOP: Transición limpia y rápida
        tl.to(contentRef.current, {
          autoAlpha: 0,
          y: "-=20",
          scale: 0.92,
          duration: 0.12,
          ease: "power2.in"
        }, "transition");

        tl.set(extraContentRef.current, { 
          display: "block",
          y: 0
        }, "transition+=0.08");

        tl.fromTo(extraContentRef.current, 
          { autoAlpha: 0, scale: 0.96, y: 20 },
          { 
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: 0.15,
            ease: "power2.out"
          }, 
          "transition+=0.08"
        );
      }

      // === 4. SCROLL INTERNO DEL CONTENIDO 2 ===
      // Solo si hay contenido que excede la ventana visible
      if (dims.contentOverflow > 0) {
        tl.to(extraContentRef.current, {
          y: -dims.contentOverflow, // Mueve el contenido hacia arriba
          duration: 0.55, // 55% de la timeline dedicado al scroll
          ease: "none", // Movimiento lineal para simular scroll natural
        }, "contentScroll");
      }

      // === 5. CAMBIO DE TEXTO DEL HEADER ===
      tl.to(pathTextRef.current, {
        autoAlpha: 0,
        duration: 0.08,
        onComplete: () => { 
          if(pathTextRef.current) pathTextRef.current.innerText = "~/rivera/profile.tsx"; 
        },
        onReverseComplete: () => { 
          if(pathTextRef.current) pathTextRef.current.innerText = "~/rivera/index.html"; 
        }
      }, "transition");
      
      tl.to(pathTextRef.current, { 
        autoAlpha: 1, 
        duration: 0.08 
      }, "transition+=0.08");

      // === 6. HABILITAR INTERACCIÓN AL FINAL ===
      tl.call(() => {
        if (extraContentRef.current) {
          extraContentRef.current.style.pointerEvents = "auto";
        }
      }, undefined, "contentScroll+=0.1");

    }, containerRef);

    return () => {
      window.removeEventListener('resize', handleResize);
      ctx.revert();
    };
  }, [containerRef, titleRef, windowRef, contentRef, extraContentRef, pathTextRef]);
}