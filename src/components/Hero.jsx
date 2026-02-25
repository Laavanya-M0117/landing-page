import heroImage from "../assets/hero-illustration.svg";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>
          <span className="glow-text">Master Coding</span><br />
          <span className="orange-text">Land Your Dream Job </span>
        </h1>

        <div className="hero-box">
          Learn DSA, ace aptitude tests, and build real projects.
          Get personalized feedback as you code your way to success.
        </div>

        <button className="primary-btn">
          Start Learning Free →
        </button>
      </div>

      <div className="hero-image">
        <img src={heroImage} alt="Hero Illustration" className="hero-img"
       />
      </div>
    </section>
  );
}

export default Hero;