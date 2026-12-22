import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { About } from './components/About.jsx';
import { Services } from './components/Services.jsx';
import { Products } from './components/Products.jsx';
import { Portfolio } from './components/Portfolio.jsx';
import { Industries } from './components/Industries.jsx';
import { HowWeWork } from './components/HowWeWork.jsx';
import { WhyChooseUs } from './components/WhyChooseUs.jsx';
import { RequestQuote } from './components/RequestQuote.jsx';
import { FAQ } from './components/FAQ.jsx';
import { Contact } from './components/Contact.jsx';
import { BrochureDownload } from './components/BrochureDownload.jsx';
import { Footer } from './components/Footer.jsx';
import { DetailModal } from './components/DetailModal.jsx';
import { AdminPanel } from './components/AdminPanel.jsx';
import { WhatsAppButton } from './components/WhatsAppButton.jsx';

const OBSERVED_SECTIONS = ['home', 'about', 'services', 'solutions', 'portfolio', 'industries', 'process', 'why-us', 'quote', 'faq', 'contact'];

function isAdminPath() {
  return window.location.pathname.replace(/\/+$/, '') === '/admin';
}

export default function App() {
  const [showAdmin, setShowAdmin] = useState(isAdminPath);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedDetail, setSelectedDetail] = useState(null);
  const [inquirySubject, setInquirySubject] = useState('');

  useEffect(() => {
    const onPopState = () => setShowAdmin(isAdminPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (showAdmin) return;
    const sections = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleEntries[0]?.target?.id) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [showAdmin]);

  const navigateTo = (path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setShowAdmin(path === '/admin');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleInquireFromModal = (subject) => {
    setSelectedDetail(null);
    setInquirySubject(subject);
    window.setTimeout(() => {
      const contactEl = document.getElementById('contact');
      contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const nameInput = document.getElementById('contact-name');
      window.setTimeout(() => nameInput?.focus(), 450);
    }, 60);
  };

  if (showAdmin) {
    return <AdminPanel onBackHome={() => navigateTo('/')} />;
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a href="#home" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[4px] focus:bg-cyan-brand focus:px-4 focus:py-2 focus:font-bold focus:text-ink">
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main>
        <Hero />
        <About />
        <Services onSelectService={setSelectedDetail} />
        <Products onSelectSolution={setSelectedDetail} />
        <Portfolio onInquire={setInquirySubject} />
        <Industries />
        <HowWeWork />
        <WhyChooseUs />
        <RequestQuote />
        <BrochureDownload />
        <FAQ />
        <Contact prefillSubject={inquirySubject} />
      </main>

      <Footer
        onSelectService={setSelectedDetail}
        onOpenAdmin={() => navigateTo('/admin')}
      />

      <WhatsAppButton />

      <DetailModal
        item={selectedDetail}
        onClose={() => setSelectedDetail(null)}
        onInquire={handleInquireFromModal}
      />
    </div>
  );
}
