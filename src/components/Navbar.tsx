import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

export type AccessMode = 'signin' | 'get-started';

interface NavbarProps {
  onOpenAccess: (mode: AccessMode) => void;
}

const NAV_LINKS = [
  { label: 'Product', href: '#product' },
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
];

export function Navbar({ onOpenAccess }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-[#f4f6f8]/86 backdrop-blur-md border-b border-[#111318]/[0.07]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1220px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Brand mark + wordmark */}
        <a
          href="#top"
          onClick={handleNavClick}
          className="flex items-center gap-2.5 text-[#111318] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2c4e7f]/40 rounded-md"
        >
          <BrandMark className="w-[22px] h-[22px] shrink-0" tone="dark" />
          <span className="text-[15px] font-semibold tracking-[0.14em] text-[#111318]">
            VENTURE<span className="text-[#2c4e7f]">IQ</span>
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 lg:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-[#4f5764] hover:text-[#111318] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#111318]/25"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Sign in + primary Get started action */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenAccess('signin')}
            className="text-[14px] font-medium text-[#424956] hover:text-[#111318] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer py-1.5"
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => onOpenAccess('get-started')}
            className="px-4 py-2 text-[13.5px] font-medium text-white bg-[#14171d] hover:bg-[#2c4e7f] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_1px_2px_rgba(17,19,24,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2c4e7f]/50 focus-visible:ring-offset-2"
          >
            Get started
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#111318] hover:bg-[#111318]/[0.05] transition-colors cursor-pointer shrink-0"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-b border-[#111318]/[0.08] bg-[#f7f8fa]/96 backdrop-blur-lg px-6 pb-6 pt-2"
        >
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-[#111318]/[0.06]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-3.5 text-[15px] font-medium text-[#2c313a] hover:text-[#111318] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenAccess('signin');
              }}
              className="w-full py-2.5 text-[14px] font-medium text-[#111318] border border-[#111318]/14 rounded-lg hover:bg-white transition-colors cursor-pointer"
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenAccess('get-started');
              }}
              className="w-full py-2.5 text-[14px] font-medium text-white bg-[#14171d] hover:bg-[#2c4e7f] rounded-lg transition-colors cursor-pointer"
            >
              Get started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
