function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-container">

        <div>
          <a href="#home" className="logo">
            <span className="logo-icon">&lt;/&gt;</span>
            SiteCraft<span>Technology</span>
          </a>

          <p>
            Building modern digital experiences for ambitious businesses.
          </p>
        </div>

        <div className="footer-links">

          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>

        </div>

      </div>

      <div className="container copyright">
        © 2026 SiteCraft Technology. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;