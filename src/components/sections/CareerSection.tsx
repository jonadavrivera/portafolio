import { useCareerAnimation } from '../../hooks/useSectionAnimations';
import { useLanguage as useLanguageContext } from '../../contexts/useLanguage';

// const EyeIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
//     <circle cx="12" cy="12" r="3"/>
//   </svg>
// );

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="#ff9800" stroke="none">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

export default function CareerSection() {
  const {
    estudiosTitleRef,
    estudiosDescriptionRef,
    cardMaestriaRef,
    cardCertificadoRef,
    cardIngenieriaRef,
  } = useCareerAnimation();
  const { t } = useLanguageContext();

  return (
    <section
      id="estudios"
      className="relative w-full bg-[#080808]/30 py-24 overflow-hidden border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* ENCABEZADO */}
        <div className="flex flex-col mb-20 border-l-4 border-[#ff9800] pl-6">
          <h2
            ref={estudiosTitleRef}
            className="text-3xl md:text-5xl font-black text-white tracking-tight opacity-0 will-change-opacity"
          >
            {t('career.title')}<span className="text-[#ff9800]">_</span>{t('career.titleHighlight')}
          </h2>
          <p ref={estudiosDescriptionRef} className="text-gray-500 font-mono text-sm mt-3 opacity-0 will-change-opacity">
            // {t('career.description')}
          </p>
        </div>

        {/* LISTA ESTILO ÍNDICE */}
        <div className="w-full border-t border-white/10 flex flex-col">

          {/* === FILA 1: MAESTRÍA === */}
          <div ref={cardMaestriaRef} className="group relative w-full py-12 md:py-16 border-b border-white/10 transition-colors duration-500 flex flex-col lg:flex-row gap-4 md:gap-8 items-start opacity-0 will-change-opacity">
            
            <div className="lg:w-1/4 flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#ff9800]"></span>
                <span className="text-[#ff9800] font-mono text-sm font-bold tracking-widest">2023 — 2024</span>
              </div>
              <span className="text-gray-400 font-mono text-sm uppercase tracking-widest">
                [ {t('career.degree')} ]
              </span>
            </div>

            <div className="lg:w-2/4 flex flex-col">
              <h3 className="text-2xl md:text-3xl font-bold text-white leading-snug transition-colors duration-500">
                {t('career.maestria.title')}
              </h3>
              <div className="flex items-center gap-3 ">
                <div className="w-12 h-px bg-white/20 mt-2"></div>
                <p className="text-base text-gray-400 mt-2 font-light italic">
                  UNIR México
                </p>
              </div>
            </div>

            <div className="lg:w-1/4 flex flex-col">
              <p className="text-gray-400 text-sm leading-relaxed font-light mb-12">
                {t('career.maestria.description')}
              </p>
            </div>
          </div>

          {/* === FILA 2: CERTIFICADO === */}
          <div ref={cardCertificadoRef} className="group relative w-full py-12 md:py-16 border-b border-white/10 flex flex-col lg:flex-row gap-8 lg:gap-16 items-start opacity-0 will-change-opacity">
            
            <div className="lg:w-1/4 flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[#ff9800] font-mono text-sm font-bold tracking-widest">2024 — 2025</span>
              </div>
              <span className="text-gray-400 font-mono text-sm uppercase tracking-widest">
                [ Certificación ]
              </span>
            </div>

            <div className="lg:w-2/4 flex flex-col">
              <h3 className="text-2xl md:text-3xl font-bold text-white leading-snug transition-all duration-500">
                {t('career.certificado.title')}
              </h3>
              <div className="flex items-center gap-3 ">
                <div className="w-12 h-px bg-white/20 mt-2"></div>
                <p className="text-base text-gray-400 mt-2 font-light italic">
                  MIU City University Miami
                </p>
              </div>
            </div>

            <div className="lg:w-1/4 flex flex-col">
              <p className="text-gray-400 text-sm leading-relaxed font-light mb-12">
                {t('career.certificado.description')}
              </p>
            </div>
          </div>

          {/* === FILA 3: INGENIERÍA Y BOTÓN === */}
          <div ref={cardIngenieriaRef} className="group relative w-full py-12 md:py-16 border-b border-white/10 flex flex-col lg:flex-row gap-8 lg:gap-16 items-start opacity-0 will-change-opacity">
            
            <div className="lg:w-1/4 flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[#ff9800] font-mono text-sm font-bold tracking-widest">2013 — 2016</span>
              </div>
              <span className="text-gray-400 font-mono text-sm uppercase tracking-widest">
                [ Carrera ]
              </span>
            </div>

            <div className="lg:w-2/4 flex flex-col">
              <h3 className="text-2xl md:text-3xl font-bold text-white leading-snug transition-all duration-500">
                {t('career.ingenieria.title')}
              </h3>
              <div className="flex items-center gap-3 ">
                <div className="w-12 h-px bg-white/20 mt-2"></div>
                <p className="text-base text-gray-400 mt-2 font-light italic">
                  Universidad Tres Culturas
                </p>
              </div>
              
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-2 text-[#ff9800]">
                  <StarIcon />
                  <span className="font-mono text-xs uppercase tracking-widest font-bold">
                    {t('career.ingenieria.recognition')}
                  </span>
                </div>
                
                {/* <button 
                  onClick={handleOpenImage}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-transparent border border-[#ff9800]/50 text-[#ff9800] hover:bg-[#ff9800] hover:text-black transition-all duration-300 font-mono text-xs uppercase tracking-widest rounded-sm group/btn"
                >
                  <span className="group-hover/btn:scale-110 transition-transform">
                    <EyeIcon />
                  </span>
                  Ver Credencial
                </button> */}
              </div>
            </div>

            <div className="lg:w-1/4 flex flex-col">
              <p className="text-gray-400 text-sm leading-relaxed font-light mb-12">
                {t('career.ingenieria.description')}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}