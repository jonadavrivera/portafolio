import { useRef, useEffect } from "react";
import { useLanguage as useLanguageContext } from "../../contexts/useLanguage";
import { useEmailModal } from "../../hooks/useEmailModal";
import { scrollToSection } from "../../hooks/useSmoothScroll";
import { useModernHeroAnimation } from "../../hooks/useModernHeroAnimation";
import JonathanImage from "../../assets/images/jonathanrivera.webp";

export default function ModernHero() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const extraContentRef = useRef<HTMLDivElement>(null);
  const pathTextRef = useRef<HTMLDivElement>(null);

  const { t } = useLanguageContext();
  const { openModal } = useEmailModal();

  useEffect(() => {
    const w = window as Window & { expandHeader?: () => void };
    const timer = setTimeout(() => w.expandHeader?.(), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const emailLink = document.getElementById("emailLink");
    const emailLinkMobile = document.getElementById("emailLinkMobile");
    const contactoNav = document.getElementById("contacto-nav");

    const handleEmailClick = (e: Event) => {
      e.preventDefault();
      openModal();
    };

    if (emailLink) {
      emailLink.addEventListener("click", handleEmailClick);
    }
    if (emailLinkMobile) {
      emailLinkMobile.addEventListener("click", handleEmailClick);
    }
    if (contactoNav) {
      contactoNav.addEventListener("click", handleEmailClick);
    }

    return () => {
      if (emailLink) emailLink.removeEventListener("click", handleEmailClick);
      if (emailLinkMobile)
        emailLinkMobile.removeEventListener("click", handleEmailClick);
      if (contactoNav)
        contactoNav.removeEventListener("click", handleEmailClick);
    };
  }, [openModal]);

  useModernHeroAnimation({
    containerRef: containerRef as React.RefObject<HTMLElement>,
    titleRef: titleRef as React.RefObject<HTMLElement>,
    windowRef: windowRef as React.RefObject<HTMLDivElement>,
    contentRef: contentRef as React.RefObject<HTMLDivElement>,
    extraContentRef: extraContentRef as React.RefObject<HTMLDivElement>,
    pathTextRef: pathTextRef as React.RefObject<HTMLDivElement>,
  });

  return (
    <section
      id="inicio"
      ref={containerRef}
      className="relative w-fulls flex flex-col items-center justify-center pt-13 min-h-screen "
    >
      {/* Grid pattern sutil */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.15]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 152, 0, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 152, 0, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      ></div>

      {/* Gradiente radial central - efecto spotlight */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-200 h-200 bg-[#ff9800] rounded-full opacity-[0.04] blur-[120px]"></div>
      </div>

      {/* Líneas decorativas */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Línea diagonal superior izquierda */}
        <div className="absolute top-0 left-0 w-200 h-px bg-linear-to-r from-transparent via-[#ff9800]/20 to-transparent -rotate-35 origin-top-left translate-y-40"></div>
        {/* Línea diagonal superior derecha */}
        <div className="absolute top-0 right-0 w-200 h-px bg-linear-to-r from-transparent via-[#ff9800]/20 to-transparent rotate-35 origin-top-right translate-y-40"></div>
        {/* Línea diagonal inferior izquierda */}
        <div className="absolute bottom-0 left-0 w-200 h-px bg-linear-to-r from-transparent via-[#ff9800]/20 to-transparent rotate-35 origin-bottom-left -translate-y-40"></div>
        {/* Línea diagonal inferior derecha */}
        <div className="absolute bottom-0 right-0 w-200 h-px bg-linear-to-r from-transparent via-[#ff9800]/20 to-transparent -rotate-35 origin-bottom-right -translate-y-40"></div>
      </div>

      {/* Efecto de noise/grain sutil para textura */}
      <div className="absolute inset-0 -z-10 opacity-[0.02]"></div>

      {/* Indicador de scroll */}
      <div className="absolute right-6 md:right-10 bottom-4 md:bottom-10 md:z-20 pointer-events-none">
        <div className="flex flex-col items-center gap-3 text-gray-400/70">
          <span className="sr-only">Scroll para ver mas</span>
          <div className="h-12 w-[2px] bg-gradient-to-b from-transparent via-[#ff9800]/50 to-transparent"></div>
          <div className="w-6 h-9 rounded-full border border-[#ff9800]/40 bg-black/20 flex items-center justify-center shadow-[0_0_16px_rgba(255,152,0,0.18)] animate-bounce [animation-duration:2.6s]">
            <svg
              className="w-7 h-7 text-[#ff9800]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <rect x="8" y="3" width="8" height="14" rx="4" strokeWidth="1" />
              <circle cx="12" cy="7" r="1.2" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>

      {/* === VENTANA PRINCIPAL === */}
      <div
        ref={windowRef}
        // Ancho inicial moderado, luego se expande con la animación
        // max-w-7xl asegura que no se salga del contenedor padre
        className="relative z-10 w-[90%] md:w-[85%] max-w-7xl bg-[#0a0a0a] border border-white/10 rounded-xl shadow-2xl flex flex-col overflow-hidden will-change-[width,height,max-width] "
      >
        {/* BARRA DE TÍTULO */}
        <div className="h-10 md:h-12 bg-[#111] border-b border-white/5 flex items-center justify-between px-4 flex-none z-50">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
            <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
          </div>
          <div
            ref={pathTextRef}
            className="font-mono text-[10px] md:text-xs text-gray-500 tracking-wider"
          >
            ~/jonathanrivera/index.html
          </div>
          <div className="w-10 text-right opacity-30 text-xs font-mono">
            {">_"}
          </div>
        </div>

        {/* CUERPO DE CONTENIDO */}
        <div className="flex-1 relative bg-[#080808] overflow-hidden">
          {/* === VISTA 1: INICIO (COMPACTA) === */}
          <div
            ref={contentRef}
            className="absolute inset-0 p-8 md:px-16 md:py-20 flex flex-col justify-center items-center z-10 overflow-hidden will-change-transform"
          >
            <div className="flex flex-col gap-6 md:gap-8 w-full max-w-4xl mx-auto py-20">
              <div className="text-center md:text-left w-full">
                <p className="text-[#ff9800] font-mono text-xs tracking-[0.2em] uppercase mb-4">
                  {t("hero.title")}
                </p>
                <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-tight">
                  Jonathan{" "}
                  <span className="text-[#ff9800]">
                    {"<"}Rivera{" />"}
                  </span>
                </h1>
              </div>

              <p className="text-gray-400 text-base md:text-lg lg:text-xl font-light leading-relaxed max-w-3xl text-center md:text-left">
                {t("hero.description")}
              </p>

              <div className="flex flex-wrap gap-4 mt-6 w-full justify-center md:justify-between">
                <div className="flex items-center gap-4 flex-wrap justify-center md:justify-start">
                  <button
                    onClick={() => scrollToSection("proyectos")}
                    className="group inline-flex items-center gap-2 px-8 py-3 bg-white/5 text-white rounded-lg font-mono text-xs md:text-sm hover:bg-white/10 transition-all border border-white/5"
                  >
                    {t("hero.buttonProjects")}
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </button>
                  <a
                    href="/CV_Jonathan_David_Rivera.pdf"
                    download="CV_Jonathan_David_Rivera.pdf"
                    className="group inline-flex items-center gap-3 dark:bg-white bg-[#ff9800] text-xs md:text-sm  text-white dark:text-black px-4 md:px-8 py-3 rounded-lg font-mono hover:bg-gray-200 transition-all duration-300"
                  >
                    {t("hero.buttonCv")}
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      ↓
                    </span>
                  </a>
                  <button
                    id="emailLink"
                    className="group inline-flex items-center gap-2 px-8 py-3 bg-[#ff9800] text-white rounded-lg font-mono text-xs md:text-sm shadow-[0_0_20px_rgba(255,152,0,0.2)] transition-transform hover:scale-105"
                  >
                    {t("common.contacto")}
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </button>
                </div>

                <div
                  id="social-mobile"
                  className="flex items-center justify-center gap-4 flex-wrap"
                  aria-label="Redes sociales"
                >
                  <a
                    href="https://www.linkedin.com/in/jonathan-david-rivera-ord/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white text-sm font-semibold flex items-center gap-2 hover:text-[#ff9800] transition-colors"
                    aria-label="LinkedIn"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                    <span>{t("hero.social.linkedin")}</span>
                  </a>
                  <a
                    href="https://github.com/jonadavrivera"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white text-sm font-semibold flex items-center gap-2 hover:text-[#ff9800] transition-colors"
                    aria-label="GitHub"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                    <span>{t("hero.social.github")}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* === VISTA 2: SOBRE MÍ (EXPANDIDA) === */}
          {/* absolute para control completo con gsap */}
          <div
            ref={extraContentRef}
            className="absolute top-0 left-0 w-full p-8 md:p-12 lg:p-16 opacity-0 pb-20 will-change-transform"
          >
            {/* Contenedor con max-width para no exceder el tamaño */}
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
                {/* Imagen */}
                <div className="md:col-span-4 sticky top-6">
                  <div className="relative group w-full flex justify-center">
                    {/* Contenedor del Círculo */}
                    <div
                      className="relative p-1 rounded-full bg-gradient-to-r from-[#ff9800] to-yellow-300 
                  w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 
                  aspect-square flex-shrink-0"
                    >
                      {/* Efecto Glow/Brillo */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ff9800]/35 via-yellow-300/30 to-[#ff9800]/35 blur-lg opacity-70 transition-opacity duration-500 group-hover:opacity-100"></div>

                      {/* Borde sutil */}
                      <div className="absolute -inset-[2px] rounded-full border border-white/10"></div>

                      {/* Imagen */}
                      <img
                        src={JonathanImage}
                        alt="Jonathan"
                        className="relative w-full h-full object-cover rounded-full border border-white/10 shadow-2xl"
                      />
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-white/5 rounded-lg border border-white/5">
                    <h4 className="text-xs font-mono text-[#ff9800] mb-3 uppercase">
                      // {t("hero.about.knowMeBetter")}
                    </h4>
                    <div className="flex flex-col gap-3">
                      <button
                        onClick={() => scrollToSection("experiencia")}
                        className="group inline-flex items-center gap-2 text-[10px] md:text-xs text-gray-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <span className="border-b border-transparent group-hover:border-[#ff9800]/70">
                          {t("hero.about.links.career")}
                        </span>
                        <span className="text-[#ff9800]/70 group-hover:text-[#ff9800] transition-colors">
                          →
                        </span>
                      </button>
                      <button
                        onClick={() => scrollToSection("estudios")}
                        className="group inline-flex items-center gap-2 text-[10px] md:text-xs text-gray-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <span className="border-b border-transparent group-hover:border-[#ff9800]/70">
                          {t("hero.about.links.education")}
                        </span>
                        <span className="text-[#ff9800]/70 group-hover:text-[#ff9800] transition-colors">
                          →
                        </span>
                      </button>
                      <button
                        onClick={() => scrollToSection("tecnologias")}
                        className="group inline-flex items-center gap-2 text-[10px] md:text-xs text-gray-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <span className="border-b border-transparent group-hover:border-[#ff9800]/70">
                          {t("hero.about.links.technologies")}
                        </span>
                        <span className="text-[#ff9800]/70 group-hover:text-[#ff9800] transition-colors">
                          →
                        </span>
                      </button>
                      <button
                        onClick={() => scrollToSection("proceso-trabajo")}
                        className="group inline-flex items-center gap-2 text-[10px] md:text-xs text-gray-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <span className="border-b border-transparent group-hover:border-[#ff9800]/70">
                          {t("hero.about.links.workProcess")}
                        </span>
                        <span className="text-[#ff9800]/70 group-hover:text-[#ff9800] transition-colors">
                          →
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Texto */}
                <div className="md:col-span-8 space-y-8">
                  <div className="border-b border-white/5 pb-6">
                    <h2 className="text-xs font-mono text-[#ff9800] mb-3 tracking-[0.3em] uppercase flex items-center gap-2">
                      <span className="w-8 h-[1px] bg-[#ff9800]"></span>
                      {t("hero.about.aboutTitle")}
                    </h2>
                    <h3 className="text-2xl md:text-4xl font-bold text-white leading-tight">
                      {t("hero.about.engineeringTitle")}{" "}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff9800] to-yellow-200">
                        {t("hero.about.engineeringHighlight")}
                      </span>
                    </h3>
                  </div>

                  <div className="prose prose-invert prose-lg text-gray-400 font-light leading-relaxed space-y-4">
                    <p>{t("hero.about.paragraph1")}</p>
                    <p>{t("hero.about.paragraph2")}</p>
                    <p className="hidden md:block">
                      {t("hero.about.paragraph3")}
                    </p>
                  </div>

                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
