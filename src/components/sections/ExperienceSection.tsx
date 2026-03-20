import { useLanguage as useLanguageContext } from "../../contexts/useLanguage";

export default function ExperienceSection() {
  const { t, tHtml } = useLanguageContext();

  return (
    <section id="experiencia" className="relative w-full bg-[#080808]/30 py-24 overflow-hidden border-t border-white/5">
      {/* Línea divisoria central con glow sutil */}
      <div className="absolute left-1/2 -translate-x-1/2 w-px top-0 bottom-0 bg-gradient-to-b from-transparent via-[#ff9800]/40 to-transparent hidden lg:block"></div>

      <div className="max-w-7xl mx-auto px-6 relative">
        
        {/* Título de sección con estilo de encabezado de archivo */}
        <div className="flex flex-col mb-20 border-l-4 border-[#ff9800] pl-6">
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase">
            {t("experience.title")}<span className="text-[#ff9800]">_</span>{t("experience.titleHighlight")}
          </h2>
          <p className="text-gray-500 font-mono text-sm mt-2 opacity-60">// {t("experience.status")}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 relative">
          
          {/* COLUMNA 1: CONTACTO MEDIOS (ESTRUCTURA) */}
          <div className="relative p-6 md:p-12 lg:pr-20 border-b lg:border-b-0 border-white/5">
            <div className="flex flex-col h-full">
              {/* Badge de tiempo minimalista */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-px bg-white/20"></div>
                <span className="font-mono text-xs  text-white/40 font-bold tracking-widest uppercase">
                  2017 — 2025
                </span>
              </div>

              <h3 className="text-5xl md:text-7xl font-black text-white leading-[0.9] mb-6">
                Contacto <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff9800] to-yellow-200">en Medios</span>
              </h3>
              
              <div className="text-gray-400 text-lg leading-relaxed font-light mb-12 prose-invert">
                {tHtml('experience.description1')}
                {tHtml('experience.description2')}
                {tHtml('experience.description3')}
              </div>

              {/* Tecnologías: Estilo etiquetas de código limpias */}
              <div className="mt-auto flex flex-wrap gap-2">
                {['PHP','Laravel', 'Livewire', 'JavaScript', 'React', 'Flutter', 'MySQL', 'Firebase', 'VPS','Web Hosting'].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 text-gray-400 font-mono text-[10px] rounded-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* COLUMNA 2: FREELANCE (DINAMISMO) */}
          <div className="relative p-6 md:p-12 lg:pl-20">
            <div className="flex flex-col h-full">
              {/* Badge de tiempo minimalista */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-px bg-white/20"></div>
                <span className="font-mono text-xs text-[#ff9800] font-bold tracking-widest uppercase">
                  2015 — Present
                </span>
              </div>

              <h3 className="text-5xl md:text-7xl font-black text-white leading-[0.9] mb-6 italic">
                {t('experience.freelance.title')} <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff9800] to-yellow-200">{t('experience.freelance.titleHighlight')}</span>
              </h3>
              
              <div className="text-gray-400 text-lg leading-relaxed font-light mb-12">
                {t('experience.freelance.description')}
              </div>

              {/* Tecnologías: Estilo moderno con el naranja del Hero */}
              <div className="mt-auto flex flex-wrap gap-2">
                {['Flutter', 'GSAP', 'Astro', 'Python'].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-[#ff9800]/10 border border-[#ff9800]/20 text-[#ff9800] font-mono text-[10px] rounded-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

        
      </div>

      <style>{`
        .outline-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.3);
          color: transparent;
        }
      `}</style>
    </section>
  );
}