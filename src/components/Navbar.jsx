function Navbar() {

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="navbar">
      <div className="logo-container">
        <div className="logo-icon">{`</>`}</div>
        <h2 className="logo-text">TestPlatform</h2>
      </div>

      <ul className="nav-links">
        <li onClick={() => scrollToSection("features")}>Features</li>
        <li onClick={() => scrollToSection("journey")}>How it Works</li>
        <li onClick={() => scrollToSection("cta")}>Explore</li>
        <li>Log in</li>
      </ul>
    </nav>
  );
}

export default Navbar;