import { useProjectsAnimation } from '../../hooks/useProjectsAnimation';
import { useProjectModal } from '../../hooks/useProjectModal';
import type { Project } from '../../hooks/useProjectModal';
import { getProjectText } from '../../hooks/useProjectModal';
import ProjectModal from '../layout/ProjectModal';
import projectsData from '../../data/projects.json';
import { getImageUrl } from '../../utils/imageLoader';
import { useLanguage as useLanguageContext } from '../../contexts/useLanguage';

export default function ProjectsSection() {
  const { proyectosSectionRef } = useProjectsAnimation();
  const { t, language } = useLanguageContext();
  const {
    isOpen, selectedProject, openModal, closeModal, goToNext, goToPrevious, canGoNext, canGoPrevious,
  } = useProjectModal();
  
  const featuredProjects = projectsData.featured as Project[];

  const handleProjectClick = (e: React.MouseEvent, project: Project) => {
    e.preventDefault();
    openModal(project, featuredProjects);
  };

  return (
    <>
      <section id="proyectos" ref={proyectosSectionRef} className="relative bg-[#050505] border-t border-white/5 overflow-hidden">
        
        {/* =========================================
            FONDO MEJORADO (Spotlight + Grid)
        ============================================= */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {/* Luz de fondo sutil */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[1000px] max-h-[1000px] bg-[#ff9800]/[0.03] rounded-full blur-[120px]"></div>
          {/* Patrón de cuadrícula tenue */}
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: `linear-gradient(#ff9800 1px, transparent 1px), linear-gradient(90deg, #ff9800 1px, transparent 1px)`, backgroundSize: '60px 60px' }}></div>
        </div>

        {/* =========================================
            VERSIÓN DESKTOP: PARALLAX SLIDE STACK 
        ============================================= */}
        <div id="proyectos-desktop" className="hidden md:block relative w-full h-screen z-10">
          
          {/* SLIDE 0: INTRODUCCIÓN */}
          <div className="desktop-slide absolute inset-0 w-full h-full bg-[#050505]/80 backdrop-blur-sm flex items-center justify-center z-[1] pt-24 pb-12">
            <div className="max-w-4xl text-center px-6">
              <div className="overflow-hidden mb-6">
                <p className="text-anim text-[#ff9800] font-mono text-sm tracking-[0.5em] uppercase">
                  // {t('projects.section.tagline')}
                </p>
              </div>
              <div className="overflow-hidden mb-8">
                <h2 className="text-anim text-5xl lg:text-7xl xl:text-8xl font-black text-white leading-tight">
                  {t('projects.section.discoverTitle')}
                </h2>
              </div>
              <div className="overflow-hidden">
                <p className="text-anim text-xl text-gray-400 font-light max-w-2xl mx-auto">
                  {t('projects.section.description')}
                </p>
              </div>
              {/* Indicador de Scroll */}
              <div className="mt-20 flex justify-center opacity-50 animate-bounce">
                <div className="w-px h-16 bg-gradient-to-b from-[#ff9800] to-transparent"></div>
              </div>
            </div>
          </div>

          {/* SLIDES 1 a N: PROYECTOS DESTACADOS */}
          {featuredProjects.map((project, index) => {
            const isEven = index % 2 === 0;
            const projectNumber = String(index + 1).padStart(2, '0');
            
            // Paleta de colores alternados para cada proyecto
            const colorSchemes = [
              { primary: '#ff9800', secondary: '255, 152, 0' },   // Naranja
              { primary: '#3b82f6', secondary: '59, 130, 246' },  // Azul
              { primary: '#a855f7', secondary: '168, 85, 247' },  // Morado
              { primary: '#06b6d4', secondary: '6, 182, 212' },   // Cyan
              { primary: '#f43f5e', secondary: '244, 63, 94' },   // Rosa
            ];
            const colorScheme = colorSchemes[index % colorSchemes.length];

            return (
              <div key={project.id} className="desktop-slide absolute inset-0 w-full h-full bg-[#0a0a0a] flex items-center justify-center shadow-[-30px_0_50px_rgba(0,0,0,0.8)]" style={{ zIndex: index + 2 }}>
                
                {/* Efectos de fondo dinámicos (inspirados en ModernHero) */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  {/* Gradiente radial central - spotlight */}
                  <div 
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.06] blur-[140px]"
                    style={{ backgroundColor: colorScheme.primary }}
                  ></div>
                  
                  {/* Segundo gradiente desplazado para profundidad */}
                  <div 
                    className={`absolute ${isEven ? 'top-[20%] right-[10%]' : 'bottom-[20%] left-[10%]'} w-[500px] h-[500px] rounded-full opacity-[0.04] blur-[100px]`}
                    style={{ backgroundColor: colorScheme.primary }}
                  ></div>
                  
                  {/* Grid pattern sutil */}
                  <div 
                    className="absolute inset-0 opacity-[0.03]" 
                    style={{
                      backgroundImage: `linear-gradient(rgba(${colorScheme.secondary}, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(${colorScheme.secondary}, 0.1) 1px, transparent 1px)`,
                      backgroundSize: '60px 60px'
                    }}
                  ></div>
                </div>

                {/* pt-28 asegura que el navbar no tape el contenido, pb-12 da respiro abajo */}
                <div className={`w-full max-w-[1800px] h-full pt-28 pb-12 px-12 lg:px-24 flex items-center gap-12 lg:gap-20 ${isEven ? 'flex-row' : 'flex-row-reverse'} relative z-10`}>
                  
                  {/* COLUMNA DE IMAGEN (55% del espacio) */}
                  {/* Controlamos la altura con h-[50vh] xl:h-[65vh] para que NUNCA se desborde verticalmente */}
                  <div 
                    className="w-[55%] h-[50vh] xl:h-[65vh] relative rounded-2xl overflow-hidden cursor-pointer group shadow-2xl border flex-shrink-0 bg-[#111111]"
                    style={{ borderColor: `rgba(${colorScheme.secondary}, 0.2)` }}
                    onClick={(e) => handleProjectClick(e, project)}
                  >
                    <div className="absolute inset-0 w-full h-full p-6 flex items-center justify-center">
                      <img
                        src={getImageUrl(project.previewImage)}
                        alt={getProjectText(project.title, language)}
                        className="project-img max-w-full max-h-full object-contain origin-center"
                      />
                    </div>
                    {/* Hover Overlay */}
                    <div 
                      className="absolute inset-0 mix-blend-overlay opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-10"
                      style={{ backgroundColor: colorScheme.primary }}
                    ></div>
                  </div>

                  {/* COLUMNA DE TEXTO (45% del espacio) */}
                  <div className="w-[45%] flex flex-col justify-center relative h-full py-4">
                    {/* Número gigante de fondo */}
                    <div 
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] xl:text-[300px] font-black pointer-events-none select-none z-0"
                      style={{ color: `rgba(${colorScheme.secondary}, 0.03)` }}
                    >
                      {projectNumber}
                    </div>

                    <div className="relative z-10 flex flex-col h-full justify-center">
                      <div className="overflow-hidden mb-4 xl:mb-6">
                        <div className="text-anim flex items-center gap-4">
                          <div 
                            className="w-8 h-px"
                            style={{ backgroundColor: colorScheme.primary }}
                          ></div>
                          <p 
                            className="font-mono text-xs uppercase tracking-[0.4em]"
                            style={{ color: colorScheme.primary }}
                          >
                            {getProjectText(project.category, language)}
                          </p>
                        </div>
                      </div>

                      <div className="overflow-hidden mb-6 xl:mb-8">
                        <h3 className="text-anim text-4xl xl:text-6xl font-black text-white leading-[1.1]">
                          {getProjectText(project.title, language)}
                        </h3>
                      </div>
                      
                      <div className="overflow-hidden mb-8 xl:mb-10">
                        <p className="text-anim text-gray-400 text-sm xl:text-lg font-light leading-relaxed">
                          {getProjectText(project.shortDescription, language)}
                        </p>
                      </div>

                      <div className="overflow-hidden mb-10 xl:mb-12">
                        <div className="text-anim flex flex-wrap gap-2">
                          {project.technologies.map((tech, i) => (
                            <span 
                              key={i} 
                              className="px-3 py-1.5 rounded-sm font-mono text-[10px] text-gray-300 uppercase tracking-widest border"
                              style={{ 
                                backgroundColor: `rgba(${colorScheme.secondary}, 0.08)`,
                                borderColor: `rgba(${colorScheme.secondary}, 0.2)`
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* BOTÓN SIEMPRE VISIBLE (Sin clase .text-anim ni overflow-hidden que lo oculte) */}
                      <div className="mt-auto md:mt-0">
                        <button 
                          onClick={(e) => handleProjectClick(e, project)} 
                          className="group inline-flex items-center gap-4 text-white font-mono text-xs uppercase tracking-widest transition-colors"
                          style={{ 
                            '--hover-color': colorScheme.primary 
                          } as React.CSSProperties}
                          onMouseEnter={(e) => e.currentTarget.style.color = colorScheme.primary}
                          onMouseLeave={(e) => e.currentTarget.style.color = 'white'}
                        >
                          <span 
                            className="w-12 h-12 rounded-full border flex items-center justify-center transition-all"
                            style={{ 
                              borderColor: `rgba(${colorScheme.secondary}, 0.5)`,
                              backgroundColor: `rgba(${colorScheme.secondary}, 0.1)`,
                              color: colorScheme.primary
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = colorScheme.primary;
                              e.currentTarget.style.color = '#000';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor = `rgba(${colorScheme.secondary}, 0.1)`;
                              e.currentTarget.style.color = colorScheme.primary;
                            }}
                          >
                            <span className="group-hover:translate-x-1 transition-transform text-2xl">→</span>
                          </span>
                          {t('common.verProyecto')}
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}

          {/* SLIDE N+1: OUTRO */}
          <div className="desktop-slide absolute inset-0 w-full h-full bg-gradient-to-br from-[#ff9800] to-[#e68a00] flex items-center justify-center shadow-[-30px_0_50px_rgba(0,0,0,0.8)]" style={{ zIndex: featuredProjects.length + 2 }}>
            <div className="max-w-4xl text-center px-6 pt-24 pb-12">
              <div className="overflow-hidden mb-6">
                <p className="text-anim text-black/70 font-mono text-sm tracking-[0.5em] uppercase font-bold">
                  {/* // {t('projects.section.outro.tagline')} */}
                </p>
              </div>
              <div className="overflow-hidden mb-12">
                <h2 className="text-anim text-5xl lg:text-7xl xl:text-8xl font-black text-black leading-tight">
                  {t('projects.section.outro.title')}
                </h2>
              </div>
              <div className="overflow-hidden mb-12">
                <a href="/proyectos" className="text-anim inline-flex items-center justify-center px-10 py-5 bg-black text-white hover:bg-white hover:text-black transition-colors duration-300 font-mono text-sm uppercase tracking-widest font-bold rounded-lg">
                  {t('projects.section.outro.button')}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================
            VERSIÓN MÓVIL
        ============================================= */}
        <div id="proyectos-mobile" className="block md:hidden py-32 px-6 relative z-10">
          <div className="mb-24 text-left">
            <p className="text-[#ff9800] font-mono text-[10px] tracking-[0.4em] uppercase mb-4">
              // {t('projects.section.tagline')}
            </p>
            <h2 className="text-5xl font-black text-white uppercase tracking-tighter">
              {t('projects.section.title')}<span className="text-[#ff9800]">_</span>
            </h2>
          </div>

          <div className="space-y-24">
            {featuredProjects.map((project) => (
              <article key={project.id} className="mobile-project opacity-0 translate-y-10 will-change-transform">
                <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6 border border-white/10 relative bg-[#111111] p-4 flex items-center justify-center">
                  <img src={getImageUrl(project.previewImage)} alt={getProjectText(project.title, language)} className="max-w-full max-h-full object-contain" />
                </div>
                <div>
                  <p className="text-[#ff9800] font-mono text-[10px] uppercase tracking-[0.3em] mb-3">{getProjectText(project.category, language)}</p>
                  <h3 className="text-3xl font-black text-white mb-4">{getProjectText(project.title, language)}</h3>
                  <p className="text-gray-400 text-sm font-light mb-6">{getProjectText(project.shortDescription, language)}</p>
                  <button onClick={(e) => handleProjectClick(e, project)} className="text-white font-mono text-xs uppercase tracking-widest flex items-center gap-2 border-b border-[#ff9800] pb-1">
                    {t('common.verProyecto')} <span className="text-[#ff9800]">→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProjectModal isOpen={isOpen} project={selectedProject} onClose={closeModal} onNext={goToNext} onPrevious={goToPrevious} canGoNext={canGoNext} canGoPrevious={canGoPrevious} />
    </>
  );
}