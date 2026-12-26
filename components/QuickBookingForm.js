'use client';

import { useT } from '@/lib/i18n/client';
import { useState, useMemo, useEffect } from 'react';
import { getRouteInfo } from '@/lib/routes';
import { formatDuration, localizePath } from '@/lib/i18n/languages';
import { sendRequest } from '@/lib/sendRequest';
import RequestReceived from '@/components/RequestReceived';

// Short labels for the places whose form value is longer
const PLACE_LABELS = {
  'Bandaranaike International Airport (BIA Katunayake)': 'BIA Katunayake Airport',
  'Colombo City / Fort': 'Colombo City',
  'Galle / Southern Coast': 'Galle / South',
  Other: 'Other Location',
};

export default function QuickBookingForm() {
  const { t, lang } = useT();
  const [viewMode, setViewMode] = useState('quick'); // 'quick' or 'analyse'
  const [tripType, setTripType] = useState('One-Way');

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
  });

  const [received, setReceived] = useState(false);
  const placeLabel = (value) => value && t(PLACE_LABELS[value] || value);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAnalyseClick = () => {
    setViewMode('analyse');
    if (typeof window !== 'undefined') {
      window.open(localizePath('/tours', lang), '_blank');
    }
  };

  // Real-time route analysis calculations
  const routeDetails = useMemo(() => {
    return getRouteInfo(formData.from, formData.to);
  }, [formData.from, formData.to]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const returnDateStr = tripType === 'Return' && formData.return_date ? `\n🔙 Return Date: ${formData.return_date}` : '';
    
    let analysisMsg = '';
    if (routeDetails) {
      analysisMsg =
        `📊 *TRIP ANALYSIS SUMMARY*\n` +
        `• Est. Distance: ~${routeDetails.km} km (${routeDetails.highway})\n` +
        `• Est. Duration: ~${routeDetails.time}\n` +
        `• Inclusions: AC, Fuel, Driver Allowance & Express Tolls Included\n\n`;
    }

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
      `📞 Phone/WhatsApp: ${formData.phone || '-'}\n` +
      `-----------------------------------\n` +
      analysisMsg +
      `Please confirm price, driver assignment, and vehicle availability. Thank you!`;

    window.open(`https://api.whatsapp.com/send?phone=94754013974&text=${encodeURIComponent(msg)}`, '_blank');
    sendRequest({ kind: 'booking', lang, tripType, ...formData }).then(setReceived);
  };

  // Step-by-step progressive reveal booleans for mobile
  const hasFrom = Boolean(formData.from);
  const hasTo = hasFrom && Boolean(formData.to);
  const hasDate = hasTo && Boolean(formData.date);
  const hasReturnDate = tripType === 'Return' ? (hasDate && Boolean(formData.return_date)) : true;
  const hasPassengers = hasDate && hasReturnDate && Boolean(formData.passengers);
  const hasVehicle = hasPassengers && Boolean(formData.vehicle);
  const hasName = hasVehicle && Boolean(formData.name.trim());
  const hasPhone = hasName && Boolean(formData.phone.trim());

  // Auto-scroll to newly revealed field on mobile
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      let targetEl = null;
      if (hasPhone) targetEl = document.querySelector('.step-submit-btn');
      else if (hasName) targetEl = document.querySelector('.step-phone');
      else if (hasVehicle) targetEl = document.querySelector('.step-name');
      else if (hasPassengers) targetEl = document.querySelector('.step-vehicle');
      else if (hasDate && hasReturnDate) targetEl = document.querySelector('.step-passengers');
      else if (hasDate && tripType === 'Return' && !formData.return_date) targetEl = document.querySelector('.step-return-date');
      else if (hasTo) targetEl = document.querySelector('.step-date');
      else if (hasFrom) targetEl = document.querySelector('.step-to');

      if (targetEl && (targetEl.classList.contains('step-visible') || targetEl.classList.contains('visible'))) {
        const timer = setTimeout(() => {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 150);
        return () => clearTimeout(timer);
      }
    }
  }, [hasFrom, hasTo, hasDate, hasReturnDate, hasPassengers, hasVehicle, hasName, hasPhone, tripType, formData.return_date]);

  return (
    <div className="quick-booking-card">
      {/* Header Title & Subtitle */}
      <div className="quick-booking-header" style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
        <h3 style={{ fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '.35rem' }}>
          <i className="fa-solid fa-van-shuttle" style={{ color: 'var(--accent)', marginRight: '.5rem' }}></i>
          {t("Trip Booking & Route Analyzer")}
        </h3>
        <p style={{ fontSize: '.88rem', color: 'var(--text-muted)', margin: 0 }}>
          {t("View estimated trip distance & travel time or send a direct quick booking to WhatsApp!")}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="quick-booking-form-wrap">
        {/* TOP TOGGLES: Mode Switcher & Trip Type Selector */}
        <div className="mode-switcher-container">
          <button
            type="button"
            className={`mode-switcher-btn ${viewMode === 'quick' ? 'active' : ''}`}
            onClick={() => setViewMode('quick')}
          >
            <i className="fa-solid fa-bolt"></i>{' '}{t("Quick Booking")}
          </button>
          <button
            type="button"
            className={`mode-switcher-btn ${viewMode === 'analyse' ? 'active' : ''}`}
            onClick={handleAnalyseClick}
          >
            <i className="fa-solid fa-chart-pie"></i>{' '}{t("Analyse Your Trip & Tours 🗺️")}
          </button>
        </div>

        <div className="trip-type-wrapper" style={{ marginBottom: '1.25rem' }}>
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

        {/* DISTANCE & TRAVEL TIME DETAILS BOX */}
        <div className={`transparent-details-box mobile-step-field ${hasTo ? 'visible step-visible' : ''}`}>
          <div className="transparent-badge-header">
            <span className="transparent-badge">
              <i className="fa-solid fa-shield-halved"></i>{' '}{t("Estimated Distance & Travel Time")}
            </span>
            <span className="transparent-badge-note">
              {routeDetails
                ? t('⚡ Route Estimate')
                : formData.from && formData.to
                  ? t('ℹ️ We will confirm the distance for this trip on WhatsApp')
                  : t('ℹ️ Select Pickup & Dropoff for an Estimate')}
            </span>
          </div>

          <div className="transparent-route-visual">
            <div className="transparent-route-point">
              <span style={{ color: '#ef4444' }}>📍</span>
              <span>{placeLabel(formData.from) || t('Select Pickup')}</span>
            </div>
            <div className="transparent-route-arrow">
              <span className="route-arrow-km">{routeDetails ? `${routeDetails.km} km` : '---'}</span>
              <i className="fa-solid fa-arrow-right-long route-arrow-icon"></i>
              <span className="route-arrow-highway">
                {routeDetails ? routeDetails.highway : t('Direct Route')}
              </span>
            </div>
            <div className="transparent-route-point">
              <span style={{ color: '#10b981' }}>🏁</span>
              <span>{placeLabel(formData.to) || t('Select Destination')}</span>
            </div>
          </div>

          <div className="transparent-metrics-grid">
            <div className="transparent-metric-card">
              <span className="label">{t("Est. Distance")}</span>
              <span className="value">{routeDetails ? `${routeDetails.km} km` : '-'}</span>
            </div>
            <div className="transparent-metric-card">
              <span className="label">{t("Est. Travel Time")}</span>
              <span className="value">{routeDetails ? formatDuration(routeDetails.time, lang) : '-'}</span>
            </div>
            <div className="transparent-metric-card">
              <span className="label">{t("Vehicle Class")}</span>
              <span className="value">{t(formData.vehicle.split(' ').slice(0, 2).join(' '))}</span>
            </div>
          </div>

          <div className="transparent-inclusions-list">
            <div className="transparent-inclusion-item">
              <i className="fa-solid fa-circle-check"></i> <span>{t("Driver Allowance Included")}</span>
            </div>
            <div className="transparent-inclusion-item">
              <i className="fa-solid fa-circle-check"></i> <span>{t("Air Conditioned Comfort")}</span>
            </div>
            <div className="transparent-inclusion-item">
              <i className="fa-solid fa-circle-check"></i> <span>{t("Fuel & Express Tolls")}</span>
            </div>
            <div className="transparent-inclusion-item">
              <i className="fa-solid fa-circle-check"></i> <span>{t("0 Hidden Extra Fees")}</span>
            </div>
          </div>
        </div>

        {/* ROW 1: Route Fields (Pickup & Drop-off) */}
        <div className="form-row">
          {/* STEP 1: Pickup Location */}
          <div className="form-group step-from mobile-step-field visible step-visible">
            <label>{t("📍 Pick-up Location *")}</label>
            <select name="from" value={formData.from} onChange={handleChange} required className="form-control">
              <option value="">{t("Select Pickup City")}</option>
              <option value="Kilinochchi">{t("Kilinochchi")}</option>
              <option value="Jaffna">{t("Jaffna")}</option>
              <option value="Vavuniya">{t("Vavuniya")}</option>
              <option value="Mullaitivu">{t("Mullaitivu")}</option>
              <option value="Mannar">{t("Mannar")}</option>
              <option value="Bandaranaike International Airport (BIA Katunayake)">{t("BIA Katunayake Airport")}</option>
              <option value="Colombo City / Fort">{t("Colombo City")}</option>
              <option value="Kandy">{t("Kandy")}</option>
              <option value="Dambulla / Sigiriya">{t("Dambulla / Sigiriya")}</option>
              <option value="Other">{t("Other Location")}</option>
            </select>
          </div>

          {/* STEP 2: Drop-off Destination */}
          <div className={`form-group step-to mobile-step-field ${hasFrom ? 'visible step-visible' : ''}`}>
            <label>{t("🏁 Drop-off Destination *")}</label>
            <select name="to" value={formData.to} onChange={handleChange} required className="form-control">
              <option value="">{t("Select Destination")}</option>
              <option value="Bandaranaike International Airport (BIA Katunayake)">{t("BIA Katunayake Airport")}</option>
              <option value="Colombo City / Fort">{t("Colombo City")}</option>
              <option value="Kilinochchi">{t("Kilinochchi")}</option>
              <option value="Jaffna">{t("Jaffna")}</option>
              <option value="Kandy">{t("Kandy")}</option>
              <option value="Sigiriya">{t("Sigiriya")}</option>
              <option value="Ella">{t("Ella")}</option>
              <option value="Nuwara Eliya">{t("Nuwara Eliya")}</option>
              <option value="Galle / Southern Coast">{t("Galle / South")}</option>
              <option value="Other">{t("Other Destination")}</option>
            </select>
          </div>
        </div>

        {/* ROW 2: Departure Date, Return Date, Passengers */}
        <div className="form-row">
          {/* STEP 3: Departure Date */}
          <div className={`form-group step-date mobile-step-field ${hasTo ? 'visible step-visible' : ''}`}>
            <label>{t("📅 Departure Date *")}</label>
            <input type="date" name="date" min={today} value={formData.date} onChange={handleChange} required />
          </div>

          {/* STEP 3b: Return Date (If Return trip active) */}
          {tripType === 'Return' && (
            <div className={`form-group step-return-date mobile-step-field ${hasDate ? 'visible step-visible' : ''}`}>
              <label>{t("🔙 Return Date *")}</label>
              <input type="date" name="return_date" min={formData.date || today} value={formData.return_date} onChange={handleChange} required />
            </div>
          )}

          {/* STEP 4: Passengers */}
          <div className={`form-group step-passengers mobile-step-field ${hasDate && hasReturnDate ? 'visible step-visible' : ''}`}>
            <label>{t("👥 Passengers *")}</label>
            <select name="passengers" value={formData.passengers} onChange={handleChange} required className="form-control">
              <option value="1-3 Passengers">{t("1-3 Passengers")}</option>
              <option value="4-7 Passengers">{t("4-7 Passengers")}</option>
              <option value="8-10 Passengers">{t("8-10 Passengers")}</option>
              <option value="11-30 Passengers">{t("11-30 Passengers (Mini Bus)")}</option>
            </select>
          </div>
        </div>

        {/* ROW 3: Preferred Vehicle & Your Name */}
        <div className="form-row">
          {/* STEP 5: Preferred Vehicle */}
          <div className={`form-group step-vehicle mobile-step-field ${hasPassengers ? 'visible step-visible' : ''}`}>
            <label>{t("🚐 Preferred Vehicle *")}</label>
            <select name="vehicle" value={formData.vehicle} onChange={handleChange} required className="form-control">
              <option value="Toyota KDH Van">{t("Toyota KDH Van (AC, 8-10 Seats)")}</option>
              <option value="Budget Car (Wagon R)">{t("Budget Car - Wagon R (AC, 1-3 Seats)")}</option>
              <option value="Mini Bus">{t("Tourist Mini Bus (AC, 15-30 Seats)")}</option>
            </select>
          </div>

          {/* STEP 6: Your Name */}
          <div className={`form-group step-name mobile-step-field ${hasVehicle ? 'visible step-visible' : ''}`}>
            <label>{t("👤 Your Name *")}</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder={t("Full Name")} required />
          </div>
        </div>

        {/* ROW 4: Phone & Submit Button */}
        <div className="form-row">
          {/* STEP 7: Phone / WhatsApp */}
          <div className={`form-group step-phone mobile-step-field ${hasName ? 'visible step-visible' : ''}`}>
            <label>{t("📞 Phone / WhatsApp *")}</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} pattern="\+?[0-9 \-]{9,17}" title={t("Enter a valid phone number, for example 0754013974 or +94754013974")} placeholder="0754013974" required />
          </div>

          {/* STEP 8: Submit Button */}
          <div className={`step-submit-btn mobile-step-field ${hasPhone ? 'visible step-visible' : ''}`} style={{ alignSelf: 'flex-end' }}>
            <button type="submit" className="btn btn-accent btn-full btn-lg">
              <i className="fa-brands fa-whatsapp"></i>{' '}{t("Instant WhatsApp Quote & Quick Booking")}
            </button>
          </div>
        </div>
        <RequestReceived received={received} />
      </form>
    </div>
  );
}

