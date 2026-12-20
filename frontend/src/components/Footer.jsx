import Logo from "./Logo";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        <div id="about">
          <Logo />
          <p>Connecting businesses and transport operators across Nepal.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
        </div>

        <div>
          <h3>About CargoFlow</h3>
          <p>Kathmandu, Nepal</p>
          <p>Final Year Project</p>
          <p>Currently under development</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} CargoFlow. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
