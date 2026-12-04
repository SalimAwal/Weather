import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true); // no backend: just confirm on screen
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section>
      <h1>Contact us</h1>
      <form onSubmit={handleSubmit} className="form">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" value={form.name}
               onChange={handleChange} required />

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email}
               onChange={handleChange} required />

        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows="5" value={form.message}
                  onChange={handleChange} required />

        <button className="btn" type="submit">Send message</button>
      </form>
      {sent && <p role="status">Thanks! Your message has been sent.</p>}
    </section>
  );
}
