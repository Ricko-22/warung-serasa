import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import '../styles/back-to-top.css';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="Kembali ke atas halaman"
      className="back-to-top"
    >
      <ArrowUp className="back-to-top__icon" />
    </button>
  );
}
