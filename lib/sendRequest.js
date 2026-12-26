/** Emails the request to Sparrow Travels. Resolves to true only when the email was accepted. */
export async function sendRequest(details) {
  try {
    const response = await fetch('/api/booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(details),
      keepalive: true, // still goes out if WhatsApp takes over the screen
    });
    return response.ok;
  } catch {
    return false;
  }
}
