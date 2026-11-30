import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { GallerySection } from './sections/GallerySection';
import { ContactSection } from './sections/ContactSection';
import { ProjectCaseStudyPage } from './pages/ProjectCaseStudyPage';
import { PROJECTS } from './data/projects';
import { NAV_LINKS } from './data/profile';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [projectSlug, setProjectSlug] = useState<string | null>(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#/projects/')) {
      return hash.replace('#/projects/', '');
    }
    return null;
  });

  // Sync hash routing for dedicated project case-study pages
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/projects/')) {
        setProjectSlug(hash.replace('#/projects/', ''));
      } else {
        setProjectSlug(null);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const currentProject = projectSlug
    ? PROJECTS.find((p) => p.slug === projectSlug) ?? null
    : null;

  // Update SEO document title dynamically
  useEffect(() => {
    if (currentProject) {
      document.title = `${currentProject.title} | Abhishek S Portfolio`;
    } else {
      document.title = 'Abhishek S | Electrical & Electronics Engineering Portfolio';
    }
  }, [currentProject]);

  // Track active section via IntersectionObserver on main portfolio view
  useEffect(() => {
    if (currentProject) return;

    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [currentProject]);

  const handleOpenProject = (slug: string) => {
    window.location.hash = `#/projects/${slug}`;
    setProjectSlug(slug);
  };

  const handleNavigateHomeSection = (href: string) => {
    const targetId = href.replace('#', '');
    if (currentProject) {
      setProjectSlug(null);
      window.location.hash = href;
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-[#061A37]">
      <ScrollProgress />
      <Navbar
        activeSection={activeSection}
        isCaseStudyView={Boolean(currentProject)}
        onNavigateHomeSection={handleNavigateHomeSection}
      />

      {currentProject ? (
        <ProjectCaseStudyPage
          project={currentProject}
          onBackToProjects={() => handleNavigateHomeSection('#projects')}
          onOpenProject={handleOpenProject}
        />
      ) : (
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onOpenProject={handleOpenProject} />
          <ExperienceSection />
          <AchievementsSection />
          <CertificationsSection />
          <GallerySection />
          <ContactSection />
        </main>
      )}

      <Footer onNavigateHomeSection={handleNavigateHomeSection} />
      <BackToTop />
    </div>
  );
}

export default App;
