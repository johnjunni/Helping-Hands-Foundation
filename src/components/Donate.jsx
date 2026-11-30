import './Donate.css';

export default function Donate() {
  return (
    <section className="donate" id="donate">
      <div className="container donate-inner">
        <h2>
          YOUR <span className="highlight">HELP</span> CAN<br />
          CHANGE A LIFE.
        </h2>
        <p>
          Every rupee you give goes toward health, education, and hope for those
          who need it most.
        </p>
        <a href="tel:03310008780" className="btn btn-primary btn-lg">
          Donate / Contact Us →
        </a>
      </div>
    </section>
  );
}