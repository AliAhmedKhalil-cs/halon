// File: components/home/FinalContact.tsx
export default function FinalContact() {
  return (
    <section className="final-section">
      <p className="final-eyebrow">Start Your Fire Protection Request</p>
      <h2 className="final-grid-title">
        Tell us about your project, facility, or supply needs.
      </h2>

      <div className="final-form-shell">
        <div className="final-contact-visual">
          <div className="final-contact-map" />
          <div className="final-contact-pin" />
          <div className="final-contact-line a" />
          <div className="final-contact-line b" />

          <div className="final-chip c1">
            <b>Cairo Office</b>
            <small>Maadi, Egypt</small>
          </div>

          <div className="final-chip c3">
            <b>Halon Group</b>
            <small>info@halongroup.net</small>
          </div>
        </div>

        <form className="final-form">
          <div className="final-field">
            <label htmlFor="fullName">Full Name</label>
            <input id="fullName" name="fullName" type="text" />
          </div>

          <div className="final-field">
            <label htmlFor="companyName">Company Name</label>
            <input id="companyName" name="companyName" type="text" />
          </div>

          <div className="final-field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" />
          </div>

          <div className="final-field">
            <label htmlFor="phone">Phone</label>
            <input id="phone" name="phone" type="tel" />
          </div>

          <div className="final-field">
            <label htmlFor="productInterest">Product Interest</label>
            <input id="productInterest" name="productInterest" type="text" />
          </div>

          <div className="final-field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" />
          </div>

          <button className="final-btn" type="button">
            Submit Request
          </button>
        </form>
      </div>
    </section>
  );
}
