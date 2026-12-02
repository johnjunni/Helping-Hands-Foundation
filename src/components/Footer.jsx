import SocialLinks from './SocialLinks';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#" className="logo">HELPING<span>HANDS</span></a>
          <p className="footer-tagline">
            Serving people. Changing lives. Building a future where no one is left behind.
          </p>
          {/* ⬅️ SOCIAL LINKS YAHAN */}
          <SocialLinks variant="footer" />
        </div>

        <div>
          <h5>Explore</h5>
          <a href="#about">About</a>
          <a href="#programs">Our Work</a>
          <a href="#gallery">Gallery</a>
          <a href="#team">Team</a>
          <a href="#impact">Impact</a>
          <a href="#contact">Contact</a>
        </div>

        <div>
          <h5>Our Focus</h5>
          <a href="#programs">Health</a>
          <a href="#programs">Child Protection</a>
          <a href="#programs">Women Empowerment</a>
          <a href="#programs">Disabled Support</a>
          <a href="#programs">Education</a>
          <a href="#programs">Community Welfare</a>
        </div>

        <div>
          <h5>Contact</h5>
          <p>📞 +92 333 8953441</p>
          <p>✉️ info.helpinghands46@gamil.com</p>
          <p>📍 Pakistan</p>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 Helping Hands Foundation. All rights reserved.</p>
        <p>Made with ❤️ to serve people.</p>
      </div>
    </footer>
  );
}