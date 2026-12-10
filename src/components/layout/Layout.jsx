import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../navigation/Header';
import Footer from './Footer';
import FloatingWhatsApp from '../common/FloatingWhatsApp';

export default function Layout({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F9FC] text-[#152C48]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
