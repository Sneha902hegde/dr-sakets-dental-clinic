import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import DoctorProfilePage from './pages/DoctorProfilePage';
import BracesPage from './pages/BracesPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import ServicePage from './pages/ServicePage';
import { NavContext, type Page } from './hooks/useNav';
import { useSeo } from './hooks/useSeo';
import { seoForPage } from './data/seo';
import { services, type ServiceKey } from './data/services';

// Map a real URL path (e.g. "/about" or "/dental-implants") to a page.
const pathToPage = (rawPath: string): Page => {
  const path = rawPath.replace(/\/+$/, '') || '/';
  if (path === '/about') return 'about';
  if (path === '/our-team/dr-saket') return 'our-team-dr-saket';
  if (path === '/our-team/dr-sneha') return 'our-team-dr-sneha';
  if (path === '/our-team/dr-aheli') return 'our-team-dr-aheli';
  if (path === '/our-consultants/dr-aheli') return 'our-consultant-aheli';
  if (path === '/our-consultants/dr-deep-shah') return 'our-consultant-deep';
  if (path === '/our-consultants/dr-maitreyee-bhosle-shah') return 'our-consultant-maitreyee';
  if (path === '/our-consultants/dr-prajwal-sonawane') return 'our-consultant-prajwal';
  if (path === '/braces') return 'braces';
  if (path === '/gallery') return 'gallery';
  if (path === '/contact') return 'contact';
  const serviceKey = path.replace(/^\//, '') as ServiceKey;
  if (serviceKey in services) return serviceKey;
  return 'home';
};

// Map a page to its clean URL path (e.g. "about" -> "/about").
const pageToPath = (page: Page): string => {
  if (page === 'about') return '/about';
  if (page === 'our-team-dr-saket') return '/our-team/dr-saket';
  if (page === 'our-team-dr-sneha') return '/our-team/dr-sneha';
  if (page === 'our-team-dr-aheli') return '/our-team/dr-aheli';
  if (page === 'our-consultant-aheli') return '/our-consultants/dr-aheli';
  if (page === 'our-consultant-deep') return '/our-consultants/dr-deep-shah';
  if (page === 'our-consultant-maitreyee') return '/our-consultants/dr-maitreyee-bhosle-shah';
  if (page === 'our-consultant-prajwal') return '/our-consultants/dr-prajwal-sonawane';
  if (page === 'braces') return '/braces';
  if (page === 'gallery') return '/gallery';
  if (page === 'contact') return '/contact';
  if (page in services) return `/${page}`;
  return '/';
};

export default function App() {
  const [page, setPage] = useState<Page>(() => {
    if (typeof window === 'undefined') return 'home';
    // GitHub Pages 404 fallback hands the original path back via ?p=…
    const handed = new URLSearchParams(window.location.search).get('p');
    if (handed) {
      window.history.replaceState(null, '', handed);
      return pathToPage(handed);
    }
    return pathToPage(window.location.pathname);
  });

  const navigate = useCallback((next: Page) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.history.pushState(null, '', pageToPath(next));
  }, []);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      // If the section lives on the contact page (e.g. 'book'), go there first.
      const contactSections = ['book'];
      if (contactSections.includes(sectionId)) {
        setPage('contact');
        window.history.pushState(null, '', `/contact#${sectionId}`);
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
        return;
      }
      if (page !== 'home') {
        setPage('home');
        window.history.pushState(null, '', `/#${sectionId}`);
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        window.history.pushState(null, '', `/#${sectionId}`);
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [page]
  );

  useEffect(() => {
    const onPop = () => setPage(pathToPage(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useSeo(seoForPage(page));

  return (
    <NavContext.Provider value={{ page, navigate, navigateToSection }}>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          {page === 'about' ? <AboutPage />
            : page === 'our-team-dr-saket' ? <DoctorProfilePage doctorKey="saket" />
            : page === 'our-team-dr-sneha' ? <DoctorProfilePage doctorKey="sneha" />
            : page === 'our-team-dr-aheli' || page === 'our-consultant-aheli' ? <DoctorProfilePage doctorKey="aheli" />
            : page === 'our-consultant-deep' ? <DoctorProfilePage doctorKey="deep" />
            : page === 'our-consultant-maitreyee' ? <DoctorProfilePage doctorKey="maitreyee" />
            : page === 'our-consultant-prajwal' ? <DoctorProfilePage doctorKey="prajwal" />
            : page === 'braces' ? <BracesPage />
            : page === 'gallery' ? <GalleryPage />
            : page === 'contact' ? <ContactPage />
            : page in services ? <ServicePage serviceKey={page as ServiceKey} />
            : <HomePage />}
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </NavContext.Provider>
  );
}
