import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>
      <p>
        I’m always open to new opportunities and collaborations. Feel free to
        reach out through the form below or directly via email.
      </p>

      <form
        className="contact-form"
        action="https://formspree.io/f/mgvpnqeg"
        method="POST"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          className="input"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          className="input"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          required
          className="textarea"
        ></textarea>
        <button type="submit" className="btn">
          Send Message
        </button>
      </form>

      <div className="social-links">
        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/yourprofile/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
        <a href="mailto:percivaldzunisani@gmail.com">Email</a>
      </div>
    </section>
  );
}
