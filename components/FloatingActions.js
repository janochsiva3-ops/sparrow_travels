export default function FloatingActions() {
  return (
    <div className="floating-actions-wrap">
      <a href="tel:+94754013974" className="floating-btn floating-btn-call" aria-label="Call 0754013974">
        <i className="fa-solid fa-phone"></i>
        <span className="mobile-bar-label">Call Now</span>
        <span className="tooltip">Call 0754013974</span>
      </a>
      <a href="https://wa.me/94754013974" className="floating-btn floating-btn-wa" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <i className="fa-brands fa-whatsapp"></i>
        <span className="mobile-bar-label">WhatsApp</span>
        <span className="tooltip">WhatsApp 24/7</span>
      </a>
    </div>
  );
}
