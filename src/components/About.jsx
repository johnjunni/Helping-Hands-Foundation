import './About.css';

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container split">
        <div className="split-text">
          <p className="section-tag">Who We Are</p>
          <h2 className="section-title">Helping Hands,<br />Healing Hearts.</h2>
          <p>
            <strong>Helping Hands Foundation</strong> exists for one reason: to serve and help people.
            We believe that a community grows stronger when every individual — regardless of age,
            gender, ability, or background — is given a fair chance to live with dignity.
          </p>
          <p>
            From providing healthcare to protecting children, empowering women, supporting people
            with disabilities, spreading education, and uplifting entire communities — our mission
            covers every corner of human need.
          </p>
          <p><strong>Vision:</strong> A society where no one is left behind.</p>
          <a href="#programs" className="btn btn-dark">Explore Our Work →</a>
        </div>
        <div className="split-img">
          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80"
            alt="Helping hands volunteering"
          />
        </div>
      </div>
    </section>
  );
}