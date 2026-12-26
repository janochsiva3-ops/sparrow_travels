import Link from '@/components/LocaleLink';
import { getT } from '@/lib/i18n/server';
import Image from 'next/image';

export default function VehiclesView({ lang = 'en' }) {
  const t = getT(lang);
  return (
    <>
      {/* PAGE HERO */}
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">{t("Home")}</Link> <span>/</span> <span>{t("Vehicles")}</span>
          </div>
          <h1>{t("Our Vehicle Fleet")}</h1>
          <p>{t("Clean, well-maintained, air-conditioned vehicles with professional drivers for your Sri Lanka journey.")}</p>
        </div>
      </div>

      {/* VEHICLES SECTION */}
      <section className="section">
        <div className="container">
          {/* Info Banner */}
          <div
            style={{
              background: 'rgba(26,58,92,0.05)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)',
              padding: '1.25rem 1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '3rem',
            }}
          >
            <span style={{ fontSize: '1.5rem' }}>ℹ️</span>
            <p style={{ margin: 0, fontSize: '.9rem', color: 'var(--text)' }}>
              {t("All our vehicles include a friendly professional driver and air conditioning. Call 0754013974 or message on WhatsApp for custom quotes.")}
            </p>
          </div>

          <div className="grid-3">
            {/* Vehicle 1: Toyota KDH Van */}
            <div className="vehicle-card">
              <div className="vehicle-img-wrap">
                <Image
                  src="/images/toyota-kdh-van.jpg"
                  alt={t("Toyota KDH Van")}
                  width={400}
                  height={260}
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div className="vehicle-body">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '.25rem' }}>
                  <h3>{t("🚐 Toyota KDH Van")}</h3>
                  <span className="badge badge-green">{t("Most Popular")}</span>
                </div>
                <p className="vehicle-subtitle">{t("Air Conditioned | Professional Driver")}</p>
                <div className="vehicle-specs">
                  <div className="vehicle-spec"><span className="spec-icon">👥</span>{' '}{t("8 - 10 Seats")}</div>
                  <div className="vehicle-spec"><span className="spec-icon">❄️</span>{' '}{t("Dual Air Conditioning")}</div>
                  <div className="vehicle-spec"><span className="spec-icon">🧳</span>{' '}{t("Large Luggage Capacity")}</div>
                  <div className="vehicle-spec"><span className="spec-icon">🧑‍✈️</span>{' '}{t("Chauffeur Included")}</div>
                  <div className="vehicle-spec"><span className="spec-icon">🔌</span>{' '}{t("USB Phone Charging")}</div>
                  <div className="vehicle-spec"><span className="spec-icon">🎵</span>{' '}{t("Music & Entertainment")}</div>
                </div>
                <div className="vehicle-price">
                  <div style={{ fontSize: '.92rem', fontWeight: 600, color: 'var(--primary)' }}>
                    <i className="fa-solid fa-tags" style={{ color: 'var(--accent)', marginRight: '.4rem' }}></i>
                    {t("Contact us for custom best rates & itinerary offers")}
                  </div>
                </div>
                <Link href="/booking?vehicle=Toyota KDH Van" className="btn btn-accent btn-full">
                  <i className="fa-solid fa-calendar-check"></i>{' '}{t("Book Toyota KDH")}
                </Link>
              </div>
            </div>

            {/* Vehicle 2: Budget Car (Wagon R) */}
            <div className="vehicle-card">
              <div className="vehicle-img-wrap" style={{ background: 'var(--bg2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <div style={{ fontSize: '4.5rem', marginBottom: '0.5rem' }}>🚙</div>
                  <p style={{ color: 'var(--text)', fontWeight: 700, fontSize: '0.95rem', margin: 0 }}>{t("Suzuki Wagon R")}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: 0 }}>{t("Budget Car")}</p>
                </div>
              </div>
              <div className="vehicle-body">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '.25rem' }}>
                  <h3>{t("🚙 Budget Car (Wagon R)")}</h3>
                  <span className="badge badge-accent">{t("Best Value")}</span>
                </div>
                <p className="vehicle-subtitle">{t("Affordable Solo & Couple Travel | Air Conditioned")}</p>
                <div className="vehicle-specs">
                  <div className="vehicle-spec"><span className="spec-icon">👥</span>{' '}{t("1 - 3 Seats")}</div>
                  <div className="vehicle-spec"><span className="spec-icon">❄️</span>{' '}{t("Air Conditioned")}</div>
                  <div className="vehicle-spec"><span className="spec-icon">🧳</span>{' '}{t("Boot Luggage Storage")}</div>
                  <div className="vehicle-spec"><span className="spec-icon">🧑‍✈️</span>{' '}{t("Driver Included")}</div>
                  <div className="vehicle-spec"><span className="spec-icon">⛽</span>{' '}{t("Super Fuel Efficient")}</div>
                  <div className="vehicle-spec"><span className="spec-icon">💰</span>{' '}{t("Affordable Pricing")}</div>
                </div>
                <div className="vehicle-price">
                  <div style={{ fontSize: '.92rem', fontWeight: 600, color: 'var(--primary)' }}>
                    <i className="fa-solid fa-tags" style={{ color: 'var(--accent)', marginRight: '.4rem' }}></i>
                    {t("Contact us for custom best rates & itinerary offers")}
                  </div>
                </div>
                <Link href="/booking?vehicle=Budget Car (Wagon R)" className="btn btn-accent btn-full">
                  <i className="fa-solid fa-calendar-check"></i>{' '}{t("Book Wagon R")}
                </Link>
              </div>
            </div>

            {/* Vehicle 3: Mini Bus */}
            <div className="vehicle-card">
              <div className="vehicle-img-wrap" style={{ background: 'var(--bg2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <div style={{ fontSize: '4.5rem', marginBottom: '0.5rem' }}>🚌</div>
                  <p style={{ color: 'var(--text)', fontWeight: 700, fontSize: '0.95rem', margin: 0 }}>{t("Tourist Mini Bus")}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: 0 }}>{t("Group Coach")}</p>
                </div>
              </div>
              <div className="vehicle-body">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '.25rem' }}>
                  <h3>{t("🚌 Mini Bus")}</h3>
                  <span className="badge badge-primary">{t("Large Groups")}</span>
                </div>
                <p className="vehicle-subtitle">{t("Spacious Group Transport | Full AC & Reclining Seats")}</p>
                <div className="vehicle-specs">
                  <div className="vehicle-spec"><span className="spec-icon">👥</span>{' '}{t("15 - 30 Seats")}</div>
                  <div className="vehicle-spec"><span className="spec-icon">❄️</span>{' '}{t("Full Climate Control AC")}</div>
                  <div className="vehicle-spec"><span className="spec-icon">🧳</span>{' '}{t("Large Group Luggage Space")}</div>
                  <div className="vehicle-spec"><span className="spec-icon">🧑‍✈️</span>{' '}{t("Experienced Tour Driver")}</div>
                  <div className="vehicle-spec"><span className="spec-icon">💺</span>{' '}{t("Comfortable Reclining Seats")}</div>
                  <div className="vehicle-spec"><span className="spec-icon">🎵</span>{' '}{t("PA System & Audio")}</div>
                </div>
                <div className="vehicle-price">
                  <div style={{ fontSize: '.92rem', fontWeight: 600, color: 'var(--primary)' }}>
                    <i className="fa-solid fa-tags" style={{ color: 'var(--accent)', marginRight: '.4rem' }}></i>
                    {t("Contact us for custom best rates & itinerary offers")}
                  </div>
                </div>
                <Link href="/booking?vehicle=Mini Bus" className="btn btn-accent btn-full">
                  <i className="fa-solid fa-calendar-check"></i>{' '}{t("Book Mini Bus")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--primary)', paddingBlock: '60px' }}>
        <div className="container text-center">
          <h2 style={{ color: 'var(--white)', marginBottom: '.75rem' }}>{t("Need a Custom Quote or Route Plan?")}</h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1.05rem', marginBottom: '2rem', maxWidth: '500px', marginInline: 'auto' }}>
            {t("Chat with us on WhatsApp or call 0754013974 anytime. We'll assist you with custom pricing and route options.")}
          </p>
          <div className="cta-btn-group" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://wa.me/94754013974" target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-lg">
              <i className="fa-brands fa-whatsapp"></i>{' '}{t("Chat on WhatsApp")}
            </a>
            <a href="tel:+94754013974" className="btn btn-outline-white btn-lg">
              <i className="fa-solid fa-phone"></i>{' '}{t("Call 0754013974")}
            </a>
            <Link href="/booking" className="btn btn-outline-white btn-lg">
              <i className="fa-solid fa-calendar-check"></i>{' '}{t("Book Online")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
