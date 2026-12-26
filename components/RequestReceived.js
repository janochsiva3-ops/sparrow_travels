'use client';

import { useT } from '@/lib/i18n/client';

/** Shown under a form: a short privacy note, and a confirmation once the email has gone out. */
export default function RequestReceived({ received = false }) {
  const { t } = useT();
  return (
    <div role="status">
      {received && (
        <div className="request-received">
          <strong>✅ {t('We Have Received Your Request')}</strong>
          <span>
            {t('Thank you! We will contact you on the phone number you gave. For the fastest reply, also press Send in WhatsApp.')}
          </span>
        </div>
      )}
      <p className="form-privacy-note">
        {t('Your details are sent to Sparrow Travels so we can reply about your trip.')}
      </p>
    </div>
  );
}
