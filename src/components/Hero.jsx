import './Hero.css';

export default function Hero() {
  return (
    <header className="hero">
      <div className="container">
        <p className="hero-tag">🤝 Serving Communities Since Day One</p>
        <h1 className="hero-title">
          WE SERVE.<br />
          WE <span className="highlight">CARE.</span><br />
          WE <span className="highlight-green">LIFT.</span>
        </h1>
        <p className="hero-sub">
          Helping Hands Foundation is dedicated to serving and helping people —
          through health, education, child protection, women empowerment,
          support for disabled people, and community welfare.
        </p>
        <div className="hero-cta">
          <a href="#donate" className="btn btn-primary btn-lg">
            Support Our Mission
          </a>
          <a href="#programs" className="btn btn-outline btn-lg">
            See Our Work
          </a>
        </div>
      </div>
      <div className="hero-deco"></div>
    </header>
  );
}