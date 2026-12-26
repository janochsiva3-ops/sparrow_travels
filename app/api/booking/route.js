// Emails every booking and contact request to Sparrow Travels through Resend.
// Needs RESEND_API_KEY in the Vercel project settings.

const RECIPIENT = process.env.BOOKING_EMAIL || 'sparrowtravels.kili@gmail.com';
const SENDER = process.env.BOOKING_EMAIL_FROM || 'Sparrow Travels Website <onboarding@resend.dev>';

const FIELDS = {
  booking: {
    tripType: 'Trip type',
    from: 'From',
    to: 'To',
    date: 'Departure date',
    return_date: 'Return date',
    passengers: 'Passengers',
    vehicle: 'Vehicle',
    name: 'Name',
    phone: 'Phone / WhatsApp',
    email: 'Email',
    message: 'Notes',
  },
  contact: {
    name: 'Name',
    phone: 'Phone / WhatsApp',
    email: 'Email',
    subject: 'Subject',
    message: 'Message',
  },
};
const REQUIRED = { booking: ['from', 'to', 'date', 'name', 'phone'], contact: ['name', 'phone', 'message'] };
const LANGUAGE_NAMES = { en: 'English', ta: 'Tamil', si: 'Sinhala' };
const PHONE = /^\+?[0-9 -]{9,17}$/;
const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

const reply = (ok, status) => Response.json({ ok }, { status });

/** One line of plain text, or several for the free-text field. */
function clean(value, multiline) {
  if (typeof value !== 'string') return '';
  const text = multiline ? value : value.replace(/\s+/g, ' ');
  return text.trim().slice(0, multiline ? 2000 : 150);
}

/** wa.me needs the country code: 0754013974 becomes 94754013974. */
function whatsappNumber(phone) {
  const digits = phone.replace(/\D/g, '');
  return digits.startsWith('0') && !digits.startsWith('00') ? `94${digits.slice(1)}` : digits.replace(/^00/, '');
}

export async function POST(request) {
  const origin = request.headers.get('origin');
  if (origin && URL.parse(origin)?.host !== request.headers.get('host')) return reply(false, 403);

  let input;
  try {
    const body = await request.text();
    if (body.length > 10000) return reply(false, 413);
    input = JSON.parse(body);
  } catch {
    return reply(false, 400);
  }

  const kind = input?.kind;
  if (!Object.hasOwn(FIELDS, kind)) return reply(false, 400);

  const details = {};
  for (const field of Object.keys(FIELDS[kind])) details[field] = clean(input[field], field === 'message');
  if (details.tripType !== 'Return') delete details.return_date;
  if (REQUIRED[kind].some((field) => !details[field]) || !PHONE.test(details.phone)) return reply(false, 400);
  if (details.email && !EMAIL.test(details.email)) return reply(false, 400);

  if (!process.env.RESEND_API_KEY) return reply(false, 503);

  const lines = Object.entries(FIELDS[kind])
    .filter(([field]) => details[field])
    .map(([field, label]) => `${label}: ${details[field]}`);
  lines.push(`Website language: ${LANGUAGE_NAMES[input.lang] || 'English'}`);
  lines.push('', `Reply on WhatsApp: https://wa.me/${whatsappNumber(details.phone)}`);
  lines.push('', 'Sent from www.sparrowtravels.lk. The customer may also have sent this on WhatsApp.');

  const subject =
    kind === 'booking'
      ? `New booking: ${details.from} to ${details.to}, ${details.date} (${details.name})`
      : `New message from ${details.name}`;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: SENDER,
        to: [RECIPIENT],
        subject,
        text: lines.join('\n'),
        ...(details.email && { reply_to: details.email }),
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (response.ok) return reply(true, 200);
    console.error('Booking email was refused by Resend:', response.status);
  } catch (error) {
    console.error('Booking email could not be sent:', error.name);
  }
  return reply(false, 502);
}
