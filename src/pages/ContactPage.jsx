import { useState } from "react";

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="page-content subpage contact-page">
      <p className="eyebrow">WE'D LOVE TO HEAR FROM YOU</p>
      <h1>Get in <span>touch.</span></h1>
      <p className="intro-copy">Have a question or an idea for a city we should add? Send us a note.</p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <p className="form-note">This demo form isn't connected to an email service yet.</p>
        <label>
          Your name
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Message
          <textarea name="message" rows="5" required />
        </label>
        <button className="contact-submit" type="submit">Send message</button>
        {submitted && <p className="form-feedback" role="status">Thanks for reaching out. Message delivery will be available once an email address is connected.</p>}
      </form>
    </main>
  );
}
