function Steps() {
  return (
    <section className="journey-section">
      <section id="journey" className="journey-section"></section>

      <div className="journey-pill">Your Journey</div>

      <h2 className="journey-title">
        From Beginner to Pro in 4 Steps
      </h2>

      <div className="journey-line"></div>

      <div className="journey-icons">

        <div className="journey-step">
          <div className="circle">
            👤
            <span className="step-number">01</span>
          </div>
          <div className="journey-card">
            <h3>Create Your Account</h3>
            <p>
              Sign up in seconds and get instant access to our learning platform.
            </p>
          </div>
        </div>

        <div className="journey-step">
          <div className="circle">
            📂
            <span className="step-number">02</span>
          </div>
          <div className="journey-card">
            <h3>Choose Your Path</h3>
            <p>
              Select your learning roadmap and begin structured preparation.
            </p>
          </div>
        </div>

        <div className="journey-step">
          <div className="circle">
            🏆
            <span className="step-number">03</span>
          </div>
          <div className="journey-card">
            <h3>Practice & Learn</h3>
            <p>
              Solve challenges, take tests, and track your progress with real-time feedback.
            </p>
          </div>
        </div>

        <div className="journey-step">
          <div className="circle">
            🚀
            <span className="step-number">04</span>
          </div>
          <div className="journey-card">
            <h3>Land Your Job</h3>
            <p>
              Apply your skills and explore job opportunities matched to your profile.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Steps;