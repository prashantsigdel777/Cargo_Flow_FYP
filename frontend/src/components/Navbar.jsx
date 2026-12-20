import Logo from "./Logo";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">
        <a href="#home" className="logo-link">
          <Logo />
        </a>

        <nav className="nav-links">
          <a href="#home" className="active">
            Home
          </a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-actions">
          <button className="login-btn" disabled>
            Login
          </button>

          <button className="register-btn" disabled>
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
