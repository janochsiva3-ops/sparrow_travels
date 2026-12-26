import Link from '@/components/LocaleLink';
import { getT } from '@/lib/i18n/server';
import { formatDuration } from '@/lib/i18n/languages';
import { getRouteInfo } from '@/lib/routes';

const AIRPORT = 'Bandaranaike International Airport (BIA Katunayake)';
const NORTHERN_TOWNS = ['Kilinochchi', 'Jaffna', 'Vavuniya', 'Mullaitivu', 'Mannar'];
const OTHER_TOWNS = ['Colombo', 'Kandy', 'Sigiriya', 'Ella', 'Nuwara Eliya', 'Galle'];

const STEPS = [
  ['fa-paper-plane', 'Send your details', 'Tell us your town, travel date, number of passengers and flight number.'],
  ['fa-tag', 'Get your price', 'We reply with the price and the vehicle before you confirm.'],
  ['fa-van-shuttle', 'Travel in comfort', 'Your driver takes you door to door in an air-conditioned vehicle.'],
];

const QUESTIONS = [
  ['How much does an airport transfer cost?', 'The price depends on your town, the vehicle and the number of passengers. Message us and we will give you the full price before you book, with no hidden charges.'],
  ['Do you travel at night and early in the morning?', 'Yes. We are available 24/7, so we can plan the pickup time around your flight.'],
  ['How many people and bags can you take?', 'A Wagon R takes 1 to 3 passengers, a KDH van 8 to 10 and a mini bus 15 to 30. Tell us about large bags so we can choose the right vehicle.'],
  ['Can you take me home from the airport too?', 'Yes. We do pickups and drops in both directions. Send us your flight number when you book.'],
];

const bookingLink = (from, to) => `/booking?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`;

function RouteCard({ town, lang, t }) {
  const route = getRouteInfo(town, AIRPORT);
  return (
    <div className="airport-route" id={town.toLowerCase().replace(' ', '-')}>
      <h3>{t('{town} ⇄ Katunayake Airport', { town: t(town) })}</h3>
      <p className="airport-route-facts">
        <span><i className="fa-solid fa-road"></i> {t('About {km} km', { km: route.km })}</span>
        <span><i className="fa-regular fa-clock"></i> {t('About {time}', { time: formatDuration(route.time, lang) })}</span>
      </p>
      <div className="airport-route-links">
        <Link href={bookingLink(town, AIRPORT)} className="btn btn-primary">{t('To the Airport')}</Link>
        <Link href={bookingLink(AIRPORT, town)} className="btn btn-outline">{t('From the Airport')}</Link>
      </div>
    </div>
  );
}

function SectionTitle({ label, title, text }) {
  return (
    <div className="text-center mb-4">
      <p className="section-label">{label}</p>
      <h2 className="section-title">{title}</h2>
      <div className="divider"></div>
      {text && <p className="section-sub">{text}</p>}
    </div>
  );
}

export default function AirportView({ lang = 'en' }) {
  const t = getT(lang);
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">{t('Home')}</Link> <span>/</span> <span>{t('Airport Transfers')}</span>
          </div>
          <h1>{t('Airport Pickup & Drop from Your Town')}</h1>
          <p>
            {t('Private van and car transfers between Katunayake Airport (BIA) and Kilinochchi, Jaffna, Vavuniya, Mullaitivu, Mannar and towns across Sri Lanka.')}
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <SectionTitle
            label={t('Northern Province')}
            title={t('Airport Transfers for the North')}
            text={t('We are based in Kilinochchi and drive to and from Katunayake Airport (BIA) day and night.')}
          />
          <div className="airport-routes">
            {NORTHERN_TOWNS.map((town) => <RouteCard key={town} town={town} lang={lang} t={t} />)}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionTitle
            label={t('Other Towns')}
            title={t('From the Airport to the Rest of Sri Lanka')}
            text={t('Landing in Sri Lanka? We can take you straight to your hotel or your first stop.')}
          />
          <div className="airport-routes">
            {OTHER_TOWNS.map((town) => <RouteCard key={town} town={town} lang={lang} t={t} />)}
          </div>
          <p className="airport-note">
            {t('Distances and times are estimates. Traffic, weather and stops can change them.')}{' '}
            {t('Your town is not on the list? Ask us on WhatsApp. We travel island-wide.')}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle label={t('How It Works')} title={t('Book in 3 Easy Steps')} />
          <div className="grid-3">
            {STEPS.map(([icon, title, text], index) => (
              <div className="card" key={title}>
                <div className="card-body text-center">
                  <i className={`fa-solid ${icon} airport-step-icon`} aria-hidden="true"></i>
                  <h4>{index + 1}. {t(title)}</h4>
                  <p>{t(text)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionTitle label={t('Quick Answers')} title={t('Airport Transfer Questions')} />
          <div className="grid-2">
            {QUESTIONS.map(([question, answer]) => (
              <div className="card" key={question}>
                <div className="card-body">
                  <h4 style={{ marginBottom: '.5rem' }}>{t(question)}</h4>
                  <p style={{ fontSize: '.9rem' }}>{t(answer)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--primary)', paddingBlock: '60px' }}>
        <div className="container text-center">
          <h2 style={{ color: 'var(--white)', marginBottom: '.75rem' }}>{t('Need an airport transfer?')}</h2>
          <p style={{ color: 'rgba(255,255,255,.75)', marginBottom: '2rem' }}>
            {t('Send us your travel date and we will reply with a price.')}
          </p>
          <div className="cta-btn-group" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/booking" className="btn btn-accent btn-lg">
              <i className="fa-solid fa-calendar-check"></i> {t('Book Now')}
            </Link>
            <a href="https://wa.me/94754013974" target="_blank" rel="noopener noreferrer" className="btn btn-outline-white btn-lg">
              <i className="fa-brands fa-whatsapp"></i> {t('Chat on WhatsApp')}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
