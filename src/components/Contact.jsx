import './Contact.css';

const contacts = [
  { icon: '📞', title: 'Call Us', value: '+923338953441', href: 'tel:+923338953441' },
  { icon: '✉️', title: 'Email Us', value: 'info.helpinghands46@gamil.com', href: 'mailto:info.helpinghands46@gamil.com' },
  { icon: '📍', title: 'Visit Us', value: 'Pakistan', href: '#' },
];

// ⚠️ YAHAN APNE REAL SOCIAL LINKS DAALEIN
const socials = [
  {
    icon: '📘',
    title: 'Facebook',
    value: '@helpinghandsfoundation',
    href: 'https://www.facebook.com/share/1Ch7Qu6NQ3/',
    color: 'facebook',
  },
  {
    icon: '📸',
    title: 'Instagram',
    value: '@helpinghandsfoundation',
    href: 'https://www.instagram.com/helpinghands65386?utm_source=qr&fqnt=MXNmbmg2Z2ZtcmZ5MA==',
    color: 'instagram',
  },
  {
    icon: '💬',
    title: 'WhatsApp',
    value: '+923338953441',
    href: 'https://wa.me/+923338953441',
    color: 'whatsapp',
  },
];

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <p className="section-tag center">Get In Touch</p>
        <h2 className="section-title center">Reach Out To Us</h2>
        <p className="section-intro center">
          Want to volunteer, donate, or partner with us? We'd love to hear from you.
        </p>

        {/* Contact Cards */}
        <div className="contact-cards">
          {contacts.map((c, i) => (
            <a href={c.href} className="contact-card" key={i}>
              <div className="icon">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.value}</p>
            </a>
          ))}
        </div>

        {/* ⬅️ SOCIAL MEDIA HEADING */}
        <div className="social-section">
          <h3 className="social-heading">Follow Us on Social Media</h3>
          <p className="social-sub">Stay connected — see our latest events and updates.</p>
          <div className="social-cards">
            {socials.map((s, i) => (
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`social-card social-card-${s.color}`}
                key={i}
              >
                <div className="social-card-icon">{s.icon}</div>
                <div className="social-card-body">
                  <h4>{s.title}</h4>
                  <p>{s.value}</p>
                </div>
                <span className="social-card-arrow">→</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}