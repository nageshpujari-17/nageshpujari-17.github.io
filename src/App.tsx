import { useEffect } from 'react';
import { AllProjects } from './components/AllProjects';
import { Background } from './components/Background';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { LavanSchool } from './components/LavanSchool';
import { Nav } from './components/Nav';
import { PropertyPortal } from './components/PropertyPortal';
import { Skills } from './components/Skills';
import { profile } from './data/profile';

export function App() {
  // Sections exist only after React renders, so links like /#all-projects need a scroll on load.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <LavanSchool />
        <PropertyPortal />
        <AllProjects />
        <Background />
        <Skills />
        <Contact />
      </main>
      <footer>
        <div className="wrap">
          © {new Date().getFullYear()} {profile.name}
        </div>
      </footer>
    </>
  );
}
