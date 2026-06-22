import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'トップ', href: '#hero' },
    { label: 'トレーナー紹介', href: '#trainer' },
    { label: 'セッション', href: '#sessions' },
    { label: '料金', href: '#pricing' },
    { label: 'お客様の声', href: '#testimonials' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#1A1A1A]/95 backdrop-blur-lg border-b border-[#3A3A3A] shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => scrollToSection(e, '#hero')}
              className="text-2xl font-bold text-[#F5F3EF] font-serif tracking-tight hover:text-[#C9A961] transition-colors"
            >
              ジムトレーナー
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className="text-[#F5F3EF] hover:text-[#C9A961] transition-colors text-sm font-medium"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* CTA Button Desktop */}
            <a
              href="#booking"
              onClick={(e) => scrollToSection(e, '#booking')}
              className="hidden md:inline-block bg-[#C9A961] text-[#1A1A1A] px-6 py-3 rounded-full font-semibold text-sm hover:shadow-[0_0_30px_rgba(201,169,97,0.4)] transition-all duration-300"
            >
              体験予約
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-[#F5F3EF] p-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#1A1A1A] transform transition-transform duration-300 md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => scrollToSection(e, item.href)}
              className="text-[#F5F3EF] hover:text-[#C9A961] transition-colors text-2xl font-medium"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={(e) => scrollToSection(e, '#booking')}
            className="bg-[#C9A961] text-[#1A1A1A] px-8 py-4 rounded-full font-semibold text-lg hover:shadow-[0_0_30px_rgba(201,169,97,0.4)] transition-all duration-300 mt-4"
          >
            体験予約
          </a>
        </div>
      </div>
    </>
  );
}
