function Testimonials() {
  return (
    <section id="testimonials" className="success-section">

      <div className="success-pill">SUCCESS STORIES</div>

      <h2 className="success-title glow-text">
        Loved by Thousands of Students
      </h2>

      {/* MARQUEE WRAPPER */}
      <div className="marquee">
        <div className="marquee-track">

          {/* CARD 1 */}
          <div className="success-card">
            <div className="stars">★★★★★</div>
            <div className="quote-icon">❝</div>
            <p>
              The DSA curriculum is incredibly well-structured.
              I solved complex problems in just 3 months.
            </p>
            <div className="profile-row">
              <div className="profile-icon">AA</div>
              <span className="profile-name">Aaron</span>
            </div>
          </div>

          {/* CARD 2 (Highlighted) */}
          <div className="success-card active">
            <div className="stars glow-stars">★★★★★</div>
            <div className="quote-icon">❝</div>
            <p>
              TestPlatform transformed my coding journey.
              I cracked interviews in my first attempt!
            </p>
            <div className="profile-row">
              <div className="profile-icon orange">KK</div>
              <span className="profile-name highlight">Khushi</span>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="success-card">
            <div className="stars">★★★★★</div>
            <div className="quote-icon">❝</div>
            <p>
              Best investment in my career!
              Perfect for coding and interview prep.
            </p>
            <div className="profile-row">
              <div className="profile-icon">LV</div>
              <span className="profile-name">Lavanya</span>
            </div>
          </div>

          {/* DUPLICATE CARDS FOR INFINITE LOOP */}
          <div className="success-card">
            <div className="stars">★★★★★</div>
            <div className="quote-icon">❝</div>
            <p>
              The DSA curriculum is incredibly well-structured.
              I solved complex problems in just 3 months.
            </p>
            <div className="profile-row">
              <div className="profile-icon">AA</div>
              <span className="profile-name">Aaron</span>
            </div>
          </div>

          <div className="success-card active">
            <div className="stars glow-stars">★★★★★</div>
            <div className="quote-icon">❝</div>
            <p>
              TestPlatform transformed my coding journey.
              I cracked interviews in my first attempt!
            </p>
            <div className="profile-row">
              <div className="profile-icon orange">KK</div>
              <span className="profile-name highlight">Khushi</span>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}

export default Testimonials;