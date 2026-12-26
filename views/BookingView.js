import Link from '@/components/LocaleLink';
import { getT } from '@/lib/i18n/server';
import BookingForm from '@/components/BookingForm';

export default function BookingView({ lang = 'en' }) {
  const t = getT(lang);
  return (
    <>
      {/* PAGE HERO */}
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">{t("Home")}</Link> <span>/</span> <span>{t("Booking")}</span>
          </div>
          <h1>{t("Northern Province Trip Booking")}</h1>
          <p>
            {t("Reliable van & car transfers from Kilinochchi, Jaffna, Vavuniya, Mullaitivu, and Mannar to BIA Airport, Colombo & Island-Wide.")}
          </p>
        </div>
      </div>

      {/* BOOKING FORM SECTION */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '3rem', alignItems: 'start' }} className="booking-layout">
            {/* Booking Form */}
            <BookingForm />

            {/* Sidebar Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="card" style={{ padding: '1.75rem' }}>
                <h4 style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '.5rem' }}>
                  <i className="fa-solid fa-shield-halved" style={{ color: 'var(--accent)' }}></i>{' '}{t("Why Book With Us?")}
                </h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '.85rem', fontSize: '.9rem' }}>
                  <li style={{ display: 'flex', gap: '.6rem', alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>✓</span>{' '}{t("24/7 Island-Wide Airport Pickup & Drop")}
                  </li>
                  <li style={{ display: 'flex', gap: '.6rem', alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>✓</span>{' '}{t("Toyota KDH AC Vans & Wagons")}
                  </li>
                  <li style={{ display: 'flex', gap: '.6rem', alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>✓</span>{' '}{t("Professional, Polite & Experienced Driver")}
                  </li>
                  <li style={{ display: 'flex', gap: '.6rem', alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>✓</span>{' '}{t("Transparent Quotes — No Hidden Charges")}
                  </li>
                  <li style={{ display: 'flex', gap: '.6rem', alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>✓</span>{' '}{t("Instant WhatsApp Confirmation")}
                  </li>
                </ul>
              </div>

              <div className="card" style={{ padding: '1.75rem', background: 'var(--primary)', color: 'var(--white)' }}>
                <h4 style={{ color: 'var(--white)', marginBottom: '.5rem' }}>{t("Prefer Direct WhatsApp?")}</h4>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '.88rem', marginBottom: '1.25rem' }}>
                  {t("Need an immediate response? Message our booking team on WhatsApp directly.")}
                </p>
                <a
                  href="https://wa.me/94754013974"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent btn-full"
                >
                  <i className="fa-brands fa-whatsapp"></i>{' '}{t("WhatsApp 0754013974")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
