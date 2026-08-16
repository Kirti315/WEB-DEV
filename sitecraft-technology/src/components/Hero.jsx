function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-glow glow-one"></div>
      <div className="hero-glow glow-two"></div>

      <div className="container hero-container">

        <div className="hero-content">

          <div className="availability">
            <span></span>
            Available for new projects
          </div>

          <h1>
            We Build
            <span> Digital Experiences</span>
            That Grow Businesses.
          </h1>

          <p>
            SiteCraft Technology is a full-stack web development company
            creating fast, modern and scalable digital products for
            startups, businesses and growing brands.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">
              Start a Project →
            </a>

            <a href="#projects" className="btn btn-secondary">
              View Our Work
            </a>
          </div>

          <div className="hero-stats">

            <div>
              <strong>5+</strong>
              <span>Years Experience</span>
            </div>

            <div>
              <strong>50+</strong>
              <span>Projects Delivered</span>
            </div>

            <div>
              <strong>20+</strong>
              <span>Happy Clients</span>
            </div>

          </div>

        </div>

        <div className="hero-card">

          <div className="code-window">

            <div className="window-top">
              <div className="window-dots">
                <i></i>
                <i></i>
                <i></i>
              </div>

              <span>sitecraft.js</span>
            </div>

            <div className="code-content">
              <p>
                <span className="purple">const</span>{" "}
                <span className="blue">digitalProduct</span> = {"{"}
              </p>

              <p className="indent">
                <span className="green">design</span>:{" "}
                <span className="orange">"beautiful"</span>,
              </p>

              <p className="indent">
                <span className="green">performance</span>:{" "}
                <span className="orange">"blazing-fast"</span>,
              </p>

              <p className="indent">
                <span className="green">technology</span>:{" "}
                <span className="orange">"modern"</span>,
              </p>

              <p className="indent">
                <span className="green">scalable</span>:{" "}
                <span className="orange">true</span>,
              </p>

              <p className="indent">
                <span className="green">experience</span>:{" "}
                <span className="orange">"5+ years"</span>
              </p>

              <p>{"};"}</p>

              <p className="comment">
                // Let's build something amazing 🚀
              </p>

              <div className="code-line">
                <span></span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;