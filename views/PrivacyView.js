import Link from '@/components/LocaleLink';
import { getT } from '@/lib/i18n/server';

export default function PrivacyView({ lang = 'en' }) {
  const t = getT(lang);
  return (
    <>
      <div className="about-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">{t("Home")}</Link> <span>/</span> <span>{t("Privacy & Terms")}</span>
          </div>
          <h1>{t("Privacy & Terms")}</h1>
          <p>{t("How this website uses your details, and the services it relies on.")}</p>
        </div>
      </div>

      <section className="section">
        <div className="container privacy-text">
          <h2>{t("Your booking details")}</h2>
          <p>{t("When you fill in a booking or contact form, your name, phone number, trip details and message are sent to Sparrow Travels by WhatsApp or email. We use them to reply to you and arrange your trip.")}</p>

          <h2>{t("Visitor counts")}</h2>
          <p>{t("This website is hosted by Vercel, which counts page visits for us without using cookies.")}</p>

          <h2>{t("Google Maps reviews and maps")}</h2>
          <p>{t("This website shows reviews and maps from Google Maps. By using them you agree to Google's terms, and Google's privacy policy applies.")}</p>
          <ul>
            <li><a href="https://maps.google.com/help/terms_maps/" target="_blank" rel="noopener noreferrer">{t("Google Maps Terms")}</a></li>
            <li><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">{t("Google Privacy Policy")}</a></li>
          </ul>

          <h2>{t("Questions")}</h2>
          <p>
            {t("To ask about your details or have them deleted, contact us:")}{' '}
            <a href="mailto:sparrowtravels.kili@gmail.com">sparrowtravels.kili@gmail.com</a>
          </p>
        </div>
      </section>
    </>
  );
}
