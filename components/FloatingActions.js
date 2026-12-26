'use client';

import { useT } from '@/lib/i18n/client';

export default function FloatingActions() {
  const { t, lang } = useT();
  return (
    <div className="floating-actions-wrap" lang={lang}>
      <a href="tel:+94754013974" className="floating-btn floating-btn-call" aria-label={t("Call 0754013974")}>
        <i className="fa-solid fa-phone"></i>
        <span className="mobile-bar-label">{t("Call Now")}</span>
        <span className="tooltip">{t("Call 0754013974")}</span>
      </a>
      <a href="https://wa.me/94754013974" className="floating-btn floating-btn-wa" target="_blank" rel="noopener noreferrer" aria-label={t("Chat on WhatsApp")}>
        <i className="fa-brands fa-whatsapp"></i>
        <span className="mobile-bar-label">{t("WhatsApp")}</span>
        <span className="tooltip">{t("WhatsApp 24/7")}</span>
      </a>
    </div>
  );
}
