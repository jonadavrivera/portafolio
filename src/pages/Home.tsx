import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Loader from '../components/layout/Loader';
import Header from '../components/layout/Header';
import ModernHero from '../components/sections/ModernHero';
import ExperienceSection from '../components/sections/ExperienceSection';
import CareerSection from '../components/sections/CareerSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import TechnologiesSection from '../components/sections/TechnologiesSection';
import WorkProcess from '../components/sections/WorkProcess';
import ConclusionSection from '../components/sections/ConclusionSection';
import EmailModal from '../components/layout/EmailModal';
import Footer from '../components/layout/Footer';
import { scrollToSection } from '../hooks/useSmoothScroll';
import { useApp } from '../contexts/useApp';

function Home() {
  const { isFirstLoad, setFirstLoadComplete } = useApp();
  const [showLoader, setShowLoader] = useState(isFirstLoad);
  const [loaderComplete, setLoaderComplete] = useState(!isFirstLoad);
  const location = useLocation();

  const handleLoaderComplete = () => {
    setShowLoader(false);
    setLoaderComplete(true);
    setFirstLoadComplete(); // Marcar que la app ya se cargó
  };


  // Manejar scroll después de que el loader termine si hay hash
  useEffect(() => {
    if (loaderComplete && location.hash) {
      const timer = setTimeout(() => {
        scrollToSection(location.hash);
      }, 800); // Delay para asegurar que todo esté renderizado
      return () => clearTimeout(timer);
    }
  }, [loaderComplete, location.hash]);

  return (
    <>
      {showLoader && <Loader onComplete={handleLoaderComplete} />}
      {/* <DecarativeCircle /> */}
      <Header loaderComplete={loaderComplete} />

      <main className="relative mx-auto">
        <ModernHero />
        <ExperienceSection />
        <CareerSection />
        <ProjectsSection />
        <TechnologiesSection />
        <WorkProcess />
        <ConclusionSection />
      </main>

      <Footer />
      <EmailModal />
    </>
  );
}

export default Home;
