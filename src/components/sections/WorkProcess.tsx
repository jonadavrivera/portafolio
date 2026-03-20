import { useWorkProcessAnimation } from '../../hooks/useWorkProcessAnimation';
import { useLanguage as useLanguageContext } from '../../contexts/useLanguage';

export default function WorkProcess() {
  const {
    procesoTitleRef,
    card1Ref,
    card2Ref,
    card3Ref,
  } = useWorkProcessAnimation();
  const { t } = useLanguageContext();

  const workTitle = t('workProcess.title');
  const workTitleHighlight = t('workProcess.titleHighlight');
  const titleParts = workTitle
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .concat(workTitleHighlight ? [workTitleHighlight] : []);

  return (
    <section
      id="proceso-trabajo"
      className="relative w-full bg-[#080808]/30 px-6 py-24 overflow-hidden border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        {/* Título general de la sección */}
        <div className="mb-16 border-l-4 border-[#ff9800] pl-6">
          <h2
            id="proceso-trabajo-title"
            ref={procesoTitleRef}
            className="text-3xl md:text-5xl font-black text-white tracking-tight"
            aria-label="Proceso de trabajo"
          >
            {titleParts.map((part, idx) => (
              <span key={`${part}-${idx}`}>
                {idx > 0 && <span className="text-[#ff9800]">_</span>}
                {part}
              </span>
            ))}
          </h2>
          <p className="mt-3 text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-2xl">
            {t('workProcess.description')}
          </p>
        </div>

        {/* Tres columnas */}
        <div className="grid gap-8 md:grid-cols-3">
          {/* Columna 1: Cómo trabajo */}
          <div
            ref={card1Ref}
            className="border border-black/10 dark:border-white/10 rounded-3xl p-6 flex flex-col gap-3 bg-black/5 dark:bg-white/5 backdrop-blur-[10px] transition-colors duration-300"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {t('workProcess.how.title')}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {t('workProcess.how.description')}
            </p>
            <ul className="mt-2 space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li>{t('workProcess.how.steps.analysis')}</li>
              <li>{t('workProcess.how.steps.design')}</li>
              <li>{t('workProcess.how.steps.solution')}</li>
              <li>{t('workProcess.how.steps.development')}</li>
              <li>{t('workProcess.how.steps.testing')}</li>
              <li>{t('workProcess.how.steps.deployment')}</li>
            </ul>
          </div>

          {/* Columna 2: Servicios */}
          <div
            ref={card2Ref}
            className="border border-black/10 dark:border-white/10 rounded-3xl p-6 flex flex-col gap-3 bg-black/5 dark:bg-white/5 backdrop-blur-[10px] transition-colors duration-300"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {t('workProcess.services.title')}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {t('workProcess.services.description')}
            </p>
            <ul className="mt-2 space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li>{t('workProcess.services.items.web')}</li>
              <li>{t('workProcess.services.items.mobile')}</li>
              <li>{t('workProcess.services.items.admin')}</li>
              <li>{t('workProcess.services.items.optimization')}</li>
              <li>{t('workProcess.services.items.automation')}</li>
              <li>{t('workProcess.services.items.maintenance')}</li>
            </ul>
          </div>

          {/* Columna 3: Mi enfoque */}
          <div
            ref={card3Ref}
            className="border border-black/10 dark:border-white/10 rounded-3xl p-6 flex flex-col gap-3 bg-black/5 dark:bg-white/5 backdrop-blur-[10px] transition-colors duration-300"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {t('workProcess.approach.title')}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {t('workProcess.approach.description')}
            </p>
            <ul className="mt-2 space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li>{t('workProcess.approach.items.cleanCode')}</li>
              <li>{t('workProcess.approach.items.communication')}</li>
              <li>{t('workProcess.approach.items.delivery')}</li>
              <li>{t('workProcess.approach.items.documentation')}</li>
              <li>{t('workProcess.approach.items.scalability')}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

