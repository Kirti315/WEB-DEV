import { useState } from "react";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thanks! We will contact you soon.");

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <section className="section contact" id="contact">

      <div className="container contact-container">

        <div className="contact-content">

          <span className="eyebrow">LET'S WORK TOGETHER</span>

          <h2>
            Have an Idea?
            <span> Let's Build It.</span>
          </h2>

          <p>
            Tell us about your project and let's discuss how SiteCraft
            Technology can help turn your idea into reality.
          </p>

          <div className="contact-info">

            <div>
              <span>Email</span>
              <strong>hello@sitecrafttechnology.com</strong>
            </div>

            <div>
              <span>Experience</span>
              <strong>5+ Years Full-Stack Development</strong>
            </div>

          </div>

        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <div className="input-group">
            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Tell us about your project</label>
            <textarea
              name="message"
              rows="5"
              placeholder="I need a website for..."
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary">
            Send Message →
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;