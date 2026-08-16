const services = [
  {
    icon: "⌘",
    title: "Web Development",
    text: "Modern, responsive and high-performance websites built for your business."
  },
  {
    icon: "◈",
    title: "Full-Stack Development",
    text: "Complete frontend and backend solutions designed for scalability."
  },
  {
    icon: "⚡",
    title: "React Applications",
    text: "Fast and interactive React applications with clean architecture."
  },
  {
    icon: "◉",
    title: "UI/UX Development",
    text: "Beautiful user interfaces focused on usability and conversions."
  },
  {
    icon: "▣",
    title: "API Development",
    text: "Secure and reliable APIs that connect your applications and services."
  },
  {
    icon: "↗",
    title: "Website Optimization",
    text: "Performance, SEO and technical improvements to grow your online presence."
  }
];

function Services() {
  return (
    <section className="section services" id="services">

      <div className="container">

        <div className="section-heading">

          <span className="eyebrow">WHAT WE DO</span>

          <h2>
            Everything You Need to
            <span> Build & Grow</span>
          </h2>

          <p>
            From idea to launch, we provide complete web development
            solutions tailored to your business goals.
          </p>

        </div>

        <div className="services-grid">

          {services.map((service, index) => (
            <div className="service-card" key={index}>

              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.text}</p>

              <a href="#contact">
                Learn More →
              </a>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;