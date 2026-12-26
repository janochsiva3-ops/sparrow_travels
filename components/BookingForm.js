'use client';

import { useT } from '@/lib/i18n/client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from '@/components/LocaleLink';
import { sendRequest } from '@/lib/sendRequest';
import RequestReceived from '@/components/RequestReceived';

function BookingFormContent() {
  const { t, lang } = useT();
  const [received, setReceived] = useState(false);
  const searchParams = useSearchParams();
  const [tripType, setTripType] = useState('One-Way');
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  // Earliest selectable date (visitor's local date), set after load
  const [today, setToday] = useState('');
  useEffect(() => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    setToday(d.toISOString().slice(0, 10));
  }, []);

  const [formData, setFormData] = useState({
    from: '',
    to: '',
    date: '',
    return_date: '',
    passengers: '1-3 Passengers',
    vehicle: 'Toyota KDH Van',
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  useEffect(() => {
    const dest = searchParams.get('destination') || searchParams.get('to');
    const pickup = searchParams.get('from');
    const veh = searchParams.get('vehicle');

    setFormData((prev) => ({
      ...prev,
      to: dest || prev.to,
      from: pickup || prev.from,
      vehicle: veh || prev.vehicle,
    }));
  }, [searchParams]);

  // Bring the "press Send in WhatsApp" message into view after submitting
  useEffect(() => {
    if (submitted) document.getElementById('bookingSuccess')?.scrollIntoView({ block: 'center' });
  }, [submitted]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const returnDateStr = tripType === 'Return' && formData.return_date ? `\n🔙 Return Date: ${formData.return_date}` : '';
    const emailStr = formData.email ? `\n📧 Email: ${formData.email}` : '';

    const msg =
      `Hello Sparrow Travels! 🦅\n\n` +
      `*TRIP BOOKING REQUEST*\n` +
      `-----------------------------------\n` +
      `🔄 Trip Type: ${tripType}\n` +
      `📍 From: ${formData.from || '-'}\n` +
      `🏁 To: ${formData.to || '-'}\n` +
      `📅 Departure Date: ${formData.date || '-'}${returnDateStr}\n` +
      `👥 Passengers: ${formData.passengers || '-'}\n` +
      `🚐 Preferred Vehicle: ${formData.vehicle || '-'}\n` +
      `👤 Name: ${formData.name || '-'}\n` +
      `📞 Phone/WhatsApp: ${formData.phone || '-'}${emailStr}\n` +
      `💬 Notes: ${formData.message || 'None'}\n` +
      `-----------------------------------\n` +
      `Please confirm price and vehicle availability. Thank you!`;

    const url = `https://api.whatsapp.com/send?phone=94754013974&text=${encodeURIComponent(msg)}`;
    setWhatsappUrl(url);
    window.open(url, '_blank');
    setSubmitted(true);
    setReceived(false);
    sendRequest({ kind: 'booking', lang, tripType, ...formData }).then(setReceived);
  };

  return (
    <div id="formWrap">
      <div className="booking-page-form">
        {submitted ? (
          <div id="bookingSuccess" className="booking-success" style={{ display: 'block' }}>
            <div className="success-icon">
              <i className="fa-brands fa-whatsapp"></i>
            </div>
            <h3 style={{ marginBottom: '.5rem' }}>
              {received ? t("We Have Received Your Request") : t("One Last Step: Press Send in WhatsApp")}
            </h3>
            <p style={{ marginBottom: '1.5rem' }}>
              {received
                ? t("Thank you! We will contact you on the phone number you gave. For the fastest reply, also press Send in WhatsApp.")
                : t("Your booking message is ready, but we only receive it after you press Send in WhatsApp. If WhatsApp did not open, use the button below.")}
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
                <i className="fa-brands fa-whatsapp"></i>{' '}{t("Open My Booking in WhatsApp")}
              </a>
              <button type="button" className="btn btn-outline" onClick={() => setSubmitted(false)}>
                {t("Edit Details")}
              </button>
              <Link href="/" className="btn btn-primary">
                {t("Back to Home")}
              </Link>
            </div>
          </div>
        ) : (
          <form id="bookingForm" onSubmit={handleSubmit}>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '1.25rem', color: 'var(--primary)' }}>
              <i className="fa-solid fa-route" style={{ color: 'var(--accent)', marginRight: '.4rem' }}></i>
              {t("Book Your Ride / Airport Drop")}
            </h3>

            <div className="trip-type-wrapper">
              <button
                type="button"
                className={`trip-type-btn ${tripType === 'One-Way' ? 'active' : ''}`}
                onClick={() => setTripType('One-Way')}
              >
                <i className="fa-solid fa-arrow-right"></i>{' '}{t("One-Way Trip")}
              </button>
              <button
                type="button"
                className={`trip-type-btn ${tripType === 'Return' ? 'active' : ''}`}
                onClick={() => setTripType('Return')}
              >
                <i className="fa-solid fa-arrow-right-arrow-left"></i>{' '}{t("Return Trip")}
              </button>
            </div>

            <div className="form-section-title">{t("📍 Route Details")}</div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="b-from">{t("Pick-up Location *")}</label>
                <input
                  type="text"
                  id="b-from"
                  name="from"
                  value={formData.from}
                  onChange={handleChange}
                  placeholder={t("e.g. Kilinochchi, Jaffna, BIA Airport...")}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="b-to">{t("Drop-off Destination *")}</label>
                <input
                  type="text"
                  id="b-to"
                  name="to"
                  value={formData.to}
                  onChange={handleChange}
                  placeholder={t("e.g. Colombo, Kandy, Sigiriya, BIA Airport...")}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="b-date">{t("Departure Date *")}</label>
                <input
                  type="date"
                  id="b-date"
                  name="date"
                  min={today}
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              {tripType === 'Return' && (
                <div className="form-group">
                  <label htmlFor="b-return-date">{t("Return Date *")}</label>
                  <input
                    type="date"
                    id="b-return-date"
                    name="return_date"
                    min={formData.date || today}
                    value={formData.return_date}
                    onChange={handleChange}
                    required
                  />
                </div>
              )}

              <div className="form-group">
                <label htmlFor="b-passengers">{t("Passengers *")}</label>
                <select
                  id="b-passengers"
                  name="passengers"
                  value={formData.passengers}
                  onChange={handleChange}
                  required
                >
                  <option value="1-3 Passengers">{t("1-3 Passengers")}</option>
                  <option value="4-7 Passengers">{t("4-7 Passengers")}</option>
                  <option value="8-10 Passengers">{t("8-10 Passengers")}</option>
                  <option value="11-30 Passengers">{t("11-30 Passengers (Mini Bus)")}</option>
                </select>
              </div>
            </div>

            <div className="form-section-title">{t("🚐 Vehicle & Passenger Info")}</div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="b-vehicle">{t("Preferred Vehicle *")}</label>
                <select
                  id="b-vehicle"
                  name="vehicle"
                  value={formData.vehicle}
                  onChange={handleChange}
                  required
                >
                  <option value="Toyota KDH Van">{t("Toyota KDH Van (8-10 Seats, AC)")}</option>
                  <option value="Budget Car (Wagon R)">{t("Budget Car - Wagon R (1-3 Seats, AC)")}</option>
                  <option value="Mini Bus">{t("Tourist Mini Bus (15-30 Seats, AC)")}</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="b-name">{t("Your Full Name *")}</label>
                <input
                  type="text"
                  id="b-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t("Enter your name")}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="b-phone">{t("Phone / WhatsApp Number *")}</label>
                <input
                  type="tel"
                  id="b-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="\+?[0-9 \-]{9,17}" title={t("Enter a valid phone number, for example 0754013974 or +94754013974")} placeholder="0754013974"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="b-email">{t("Email Address (Optional)")}</label>
                <input
                  type="email"
                  id="b-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="b-message">{t("Special Notes / Flight Number (Optional)")}</label>
              <textarea
                id="b-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={t("Flight details, extra luggage requirements, pickup time...")}
              ></textarea>
            </div>

            <button type="submit" className="btn btn-accent btn-full btn-lg">
              <i className="fa-brands fa-whatsapp"></i>{' '}{t("Confirm & Send Booking via WhatsApp")}
            </button>
            <RequestReceived />
          </form>
        )}
      </div>
    </div>
  );
}

export default function BookingForm() {
  const { t } = useT();
  return (
    <Suspense fallback={<div>{t("Loading booking form...")}</div>}>
      <BookingFormContent />
    </Suspense>
  );
}
