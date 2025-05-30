import React from "react";
import "./contact.css";

const Contact = () => {
  return (
    <div className='contact-container'>
      <header className='contact-header'>
        <h1>Contact Us</h1>
      </header>
      <main className='contact-content'>
        <section className='contact-info'>
          <h2>Get in Touch</h2>
          <p>
            We'd love to hear from you! Please feel free to reach out with any
            questions, feedback, or support inquiries.
          </p>
          <ul>
            <li>
              <strong>github:</strong>{" "}
              <a href='mailto:suphttps://github.com/SobuzRport@example.com'>
                support@example.com
              </a>
            </li>
            <li>
              {/* Replace with your actual phone number if you want to include it */}
              <strong>Phone:</strong> (+99) 897-36515{" "}
              {/* Example placeholder */}
            </li>
            <li>
              {/* Replace with your actual address if relevant */}
              <strong>Address:</strong> 123 Main Street, Anytown, USA{" "}
              {/* Example placeholder */}
            </li>
          </ul>
        </section>

        <section className='feedback-section'>
          <h2>Feedback</h2>
          <p>
            Your feedback is important to us as we strive to improve our
            application. Please send us your thoughts and suggestions.
          </p>
          {/* You could add a simple form here if you want direct feedback submission */}
          {/* <form>
            <div>
              <label htmlFor="name">Name:</label>
              <input type="text" id="name" name="name" />
            </div>
            <div>
              <label htmlFor="email">Email:</label>
              <input type="email" id="email" name="email" />
            </div>
            <div>
              <label htmlFor="message">Message:</label>
              <textarea id="message" name="message"></textarea>
            </div>
            <button type="submit">Send Feedback</button>
          </form> */}
          <p>
            You can also email us directly at{" "}
            <a href='mailto:feedbahttps://github.com/SobuzRck@example.com'>
              feedback@example.com
            </a>
            .
          </p>
        </section>
      </main>
      <footer className='contact-footer'>
        <p>
          &copy; {new Date().getFullYear()} Your Company Name. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
};

export default Contact;
