'use client';

import { useT } from '@/lib/i18n/client';
import { useState } from 'react';
import { sendRequest } from '@/lib/sendRequest';
import RequestReceived from '@/components/RequestReceived';

export default function ContactForm() {
  const { t, lang } = useT();
  const [received, setReceived] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    const msg =
      `Hello Sparrow Travels! 🦅\n\n` +
      `*CONTACT ENQUIRY*\n` +
      `👤 Name: ${formData.name || '-'}\n` +
      `📞 Phone: ${formData.phone || '-'}\n` +
      `📧 Email: ${formData.email || '-'}\n` +
      `📌 Subject: ${formData.subject || '-'}\n` +
      `💬 Message: ${formData.message || '-'}`;

    window.open(`https://api.whatsapp.com/send?phone=94754013974&text=${encodeURIComponent(msg)}`, '_blank');
    sendRequest({ kind: 'contact', lang, ...formData }).then(setReceived);
  };

  return (
    <form id="contactForm" onSubmit={handleSendWhatsApp}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="c-name">{t("Your Name")}</label>
          <input
            type="text"
            id="c-name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder={t("Full name")}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="c-phone">{t("Phone / WhatsApp")}</label>
          <input
            type="tel"
            id="c-phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            pattern="\+?[0-9 \-]{9,17}" title={t("Enter a valid phone number, for example 0754013974 or +94754013974")} placeholder="0754013974"
            required
          />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="c-email">{t("Email Address")}</label>
        <input
          type="email"
          id="c-email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="your.email@example.com"
        />
      </div>
      <div className="form-group">
        <label htmlFor="c-subject">{t("Subject")}</label>
        <input
          type="text"
          id="c-subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          placeholder={t("e.g. Booking enquiry, Tour information...")}
        />
      </div>
      <div className="form-group">
        <label htmlFor="c-message">{t("Message")}</label>
        <textarea
          id="c-message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder={t("Tell us how we can help you...")}
          required
        ></textarea>
      </div>
      <button type="submit" className="btn btn-primary btn-full">
        <i className="fa-brands fa-whatsapp"></i>{' '}{t("Send via WhatsApp")}
      </button>
      <RequestReceived received={received} />
    </form>
  );
}
