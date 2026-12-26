'use client';

import { useT } from '@/lib/i18n/client';
import { useState, useEffect } from 'react';
import Link from '@/components/LocaleLink';
import Image from 'next/image';
import InstallApp from '@/components/InstallApp';
import LanguageMenu from '@/components/LanguageMenu';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Navbar() {
  const { t, lang, path: pathname } = useT();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMobileOpen(false);

  const isActive = (path) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''} ${isMobileOpen ? 'menu-open' : ''}`} id="navbar" lang={lang}>
        <div className="container nav-inner">
          <Link href="/" className="nav-logo" onClick={closeMenu}>
            <Image
              src="/images/logo.png"
              alt={t("Sparrow Travels Logo")}
              width={44}
              height={44}
              className="nav-logo-img"
            />
            <span>{t("Sparrow")}{' '}<span className="accent">{t("Travels")}</span></span>
          </Link>

          <ul className="nav-links">
            <li>
              <Link href="/" className={isActive('/') ? 'active' : ''}>
                {t("Home")}
              </Link>
            </li>
            <li>
              <Link href="/vehicles" className={isActive('/vehicles') ? 'active' : ''}>
                {t("Vehicles")}
              </Link>
            </li>
            <li>
              <Link href="/tours" className={isActive('/tours') ? 'active' : ''}>
                {t("Tours")}
              </Link>
            </li>
            <li>
              <Link href="/airport-transfers" className={isActive('/airport-transfers') ? 'active' : ''}>
                {t("Airport Transfers")}
              </Link>
            </li>
            <li>
              <Link href="/gallery" className={isActive('/gallery') ? 'active' : ''}>
                {t("Gallery")}
              </Link>
            </li>
            <li>
              <Link href="/about" className={isActive('/about') ? 'active' : ''}>
                {t("About Us")}
              </Link>
            </li>
            <li>
              <Link href="/contact" className={isActive('/contact') ? 'active' : ''}>
                {t("Contact")}
              </Link>
            </li>
          </ul>

          <LanguageMenu />

          <Link href="/booking" className={`btn btn-accent nav-cta ${isActive('/booking') ? 'active' : ''}`}>
            {t("Book a Trip")}
          </Link>

          <button
            type="button"
            className="nav-language"
            aria-label={t("Change language")}
            aria-expanded={isMobileOpen}
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            <i className="fa-solid fa-globe" aria-hidden="true"></i>
          </button>
          <button
            className={`nav-hamburger ${isMobileOpen ? 'active' : ''}`}
            id="hamburger"
            aria-label={t("Toggle menu")}
            aria-expanded={isMobileOpen}
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Mobile Backdrop Overlay */}
      <div
        className={`mobile-menu-overlay ${isMobileOpen ? 'open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      ></div>

      {/* Mobile Drawer */}
      <div className={`mobile-menu ${isMobileOpen ? 'open' : ''}`} id="mobileMenu" lang={lang}>
        <LanguageSwitcher onNavigate={closeMenu} />
        <Link href="/" className={isActive('/') ? 'active' : ''} onClick={closeMenu}>
          {t("Home")}
        </Link>
        <Link href="/vehicles" className={isActive('/vehicles') ? 'active' : ''} onClick={closeMenu}>
          {t("Vehicles")}
        </Link>
        <Link href="/tours" className={isActive('/tours') ? 'active' : ''} onClick={closeMenu}>
          {t("Tours & Destinations")}
        </Link>
        <Link href="/airport-transfers" className={isActive('/airport-transfers') ? 'active' : ''} onClick={closeMenu}>
          {t("Airport Transfers")}
        </Link>
        <Link href="/gallery" className={isActive('/gallery') ? 'active' : ''} onClick={closeMenu}>
          {t("Gallery")}
        </Link>
        <Link href="/about" className={isActive('/about') ? 'active' : ''} onClick={closeMenu}>
          {t("About Us")}
        </Link>
        <Link href="/contact" className={isActive('/contact') ? 'active' : ''} onClick={closeMenu}>
          {t("Contact")}
        </Link>
        <Link
          href="/booking"
          onClick={closeMenu}
          className={`mobile-cta ${isActive('/booking') ? 'active' : ''}`}
        >
          {t("📋 Book a Trip")}
        </Link>
        <InstallApp />
      </div>
    </>
  );
}
