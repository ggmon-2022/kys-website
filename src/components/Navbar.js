"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown, Home } from 'lucide-react';
import { menuConfig } from '@/lib/menu-config';
import { usePathname } from 'next/navigation';

const kysLogo = '/assets/kys.png';

export default function Navbar({ dict, lang }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();
  const redirectedPathName = (locale) => {
    if (!pathname) return "/";
    const segments = pathname.split("/");
    segments[1] = locale;
    return segments.join("/");
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDropdown = (key) => {
    setActiveDropdown(activeDropdown === key ? null : key);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 backdrop-blur-sm py-4'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">

        {/* LOGO SECTION */}
        <Link href={`/${lang}`} className="flex items-center gap-3 group">
          {/* Real Logo Image */}
          <div className="relative w-12 h-12">
            <Image
              src={kysLogo}
              alt="KYS Logo"
              fill
              className="object-contain"
              priority
            />
          </div>

          <div className="leading-tight">
            <h1 className="font-bold text-lg text-slate-900 uppercase tracking-tight">{dict.nav.title_main}</h1>
            <p className="text-xs font-bold text-brand-red uppercase tracking-widest">{dict.nav.title_sub}</p>
          </div>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden lg:flex items-center gap-6">
          {menuConfig.map((item) => (
            <div key={item.key} className="relative group/menu">
              {item.subItems ? (
                <button className="flex items-center gap-1 font-semibold text-slate-700 hover:text-brand-red py-2">
                  {dict.nav.menu[item.key]} <ChevronDown size={14} />
                </button>
              ) : (
                <Link href={`/${lang}${item.path}`} className="font-semibold text-slate-700 hover:text-brand-red transition-colors flex items-center">
                  {item.key === 'home' ? <Home size={20} /> : dict.nav.menu[item.key]}
                </Link>
              )}

              {item.subItems && (
                <div className="absolute top-full left-0 w-48 bg-white border border-slate-100 shadow-xl rounded-lg overflow-hidden opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all transform translate-y-2 group-hover/menu:translate-y-0">
                  {item.subItems.map((sub) => (
                    <Link
                      key={sub.key}
                      href={`/${lang}${sub.path}`}
                      className="block px-4 py-3 text-sm text-slate-600 hover:bg-red-50 hover:text-brand-red"
                    >
                      {dict.nav.menu[sub.key]}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Language Switcher */}
          <div className="flex items-center gap-2 border-l pl-4 ml-2">
            <Link href={redirectedPathName('ml')} className={`text-xs font-bold ${lang === 'ml' ? 'text-brand-red' : 'text-slate-400'}`}>മലയാളം</Link>
            <span className="text-slate-300">/</span>
            <Link href={redirectedPathName('en')} className={`text-xs font-bold ${lang === 'en' ? 'text-brand-red' : 'text-slate-400'}`}>ENG</Link>
          </div>

          {/* <button className="bg-brand-red hover:bg-red-700 text-white px-5 py-2 rounded-full font-medium transition-all shadow-lg shadow-red-900/20">
            {dict.nav.donate}
          </button> */}
        </div>

        {/* MOBILE TOGGLE */}
        <button className="lg:hidden text-slate-800" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t shadow-lg py-4 flex flex-col h-[90vh] overflow-y-auto">
          {menuConfig.map((item) => (
            <div key={item.key} className="w-full">
              {item.subItems ? (
                <>
                  <button
                    onClick={() => toggleDropdown(item.key)}
                    className="w-full flex justify-between items-center px-6 py-4 font-semibold text-lg text-slate-800 border-b border-slate-50"
                  >
                    {dict.nav.menu[item.key]}
                    <ChevronDown size={20} className={`transform transition-transform ${activeDropdown === item.key ? 'rotate-180' : ''}`} />
                  </button>
                  {activeDropdown === item.key && (
                    <div className="bg-slate-50 px-6 py-2">
                      {item.subItems.map(sub => (
                        <Link
                          key={sub.key}
                          href={`/${lang}${sub.path}`}
                          onClick={() => setIsMenuOpen(false)}
                          className="block py-3 text-slate-600"
                        >
                          {dict.nav.menu[sub.key]}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={`/${lang}${item.path}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-left px-6 py-4 font-semibold text-lg text-slate-800 border-b border-slate-50"
                >
                  {dict.nav.menu[item.key]}
                </Link>
              )}
            </div>
          ))}
          <div className="p-6 mt-4">
            {/* <button className="w-full bg-brand-red text-white py-3 rounded-lg font-bold">
              {dict.nav.donate}
            </button> */}
            <div className="flex justify-center gap-4 mt-6">
              <Link href={redirectedPathName('ml')} className="px-4 py-2 border rounded text-sm font-bold">മലയാളം</Link>
              <Link href={redirectedPathName('en')} className="px-4 py-2 border rounded text-sm font-bold">English</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
