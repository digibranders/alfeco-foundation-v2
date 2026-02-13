import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { News } from './pages/News';
import { Contact } from './pages/Contact';
import { FadeIn } from './components/FadeIn';

// Placeholder components for other pages
const Placeholder = ({ title }: { title: string }) => (
  <div className="min-h-screen bg-[#EBF3F5] pt-24">
    <FadeIn className="py-32 container mx-auto px-4 text-center">
      <h1 className="text-4xl font-bold mb-4 text-[#1A1A1A]">{title}</h1>
      <p className="text-[#1A1A1A]/70">This page is currently under construction.</p>
    </FadeIn>
  </div>
);

// ScrollToTop component to reset scroll on route change
const ScrollToTopHandler = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTopHandler />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/pillars" element={<Placeholder title="Our Pillars" />} />
          <Route path="/news" element={<News />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
