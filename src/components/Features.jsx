function Features() {
  return (
    <section className="features-section">
      <section id="features" className="features-section"></section>

      <div className="features-pill">Features</div>

      <h2 className="features-title">
        Everything You Need in One Platform
      </h2>

      <div className="features-subtext">
        From beginner-friendly tutorials to advanced DSA
        challenges, we've got you covered
      </div>

      <div className="features-grid">

        <div className="feature-card orange">
          <div className="icon orange-bg">≡</div>
          <h3>Interactive Coding Practice</h3>
          <p>
            Practice coding with real-time feedback on 500+
            challenges across multiple programming languages.
          </p>
          <span className="dot orange-dot"></span>
        </div>

        <div className="feature-card navy">
          <div className="icon navy-bg">📘</div>
          <h3>DSA Mastery</h3>
          <p>
            Master data structures and algorithms with
            structured learning paths and detailed explanations.
          </p>
          <span className="dot navy-dot"></span>
        </div>

        <div className="feature-card orange">
          <div className="icon orange-bg">🧠</div>
          <h3>Aptitude Training</h3>
          <p>
            Sharpen your problem-solving skills with
            quantitative aptitude and logical reasoning tests.
          </p>
          <span className="dot orange-dot"></span>
        </div>

        <div className="feature-card navy">
          <div className="icon navy-bg">🎯</div>
          <h3>Technical Tests</h3>
          <p>
            Take comprehensive technical assessments to
            evaluate your programming knowledge.
          </p>
          <span className="dot navy-dot"></span>
        </div>

        <div className="feature-card orange">
          <div className="icon orange-bg">💼</div>
          <h3>Job Opportunities</h3>
          <p>
            Explore curated job listings and connect
            with top companies looking for talent.
          </p>
          <span className="dot orange-dot"></span>
        </div>

        <div className="feature-card navy">
          <div className="icon navy-bg">📈</div>
          <h3>Progress Tracking</h3>
          <p>
            Monitor your learning journey with detailed
            analytics and performance insights.
          </p>
          <span className="dot navy-dot"></span>
        </div>

      </div>
    </section>
  );
}

export default Features;