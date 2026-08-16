function About() {
  return (
    <section className="section about" id="about">

      <div className="container about-container">

        <div className="about-visual">

          <div className="experience-card">
            <strong>5+</strong>
            <span>Years of<br />Experience</span>
          </div>

          <div className="about-circle">
            <div>&lt;/&gt;</div>
          </div>

        </div>

        <div className="about-content">

          <span className="eyebrow">ABOUT SITECRAFT</span>

          <h2>
            Turning Ideas Into
            <span> Powerful Digital Products.</span>
          </h2>

          <p>
            We are a passionate full-stack development team focused on
            building modern digital experiences that solve real business
            problems.
          </p>

          <p>
            With 5+ years of development experience and multiple successful
            projects, we combine clean code, modern technologies and
            thoughtful design to create products that perform.
          </p>

          <div className="tech-stack">

            <span>React</span>
            <span>JavaScript</span>
            <span>Node.js</span>
            <span>MongoDB</span>
            <span>HTML5</span>
            <span>CSS3</span>

          </div>

          <a href="#contact" className="btn btn-primary">
            Work With Us →
          </a>

        </div>

      </div>

    </section>
  );
}

export default About;