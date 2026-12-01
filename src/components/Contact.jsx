import './Contact.css';

const contacts = [
  { icon: '📞', title: 'Call Us', value: '+92 333 8953441', href: 'tel:+92 333 8953441' },
  { icon: '✉️', title: 'Email Us', value: 'info.helpinghands46@gamil.com', href: 'mailto:info.helpinghands46@gamil.com' },
  { icon: '📍', title: 'Visit Us', value: 'Pakistan', href: '#' },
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
        <div className="contact-cards">
          {contacts.map((c, i) => (
            <a href={c.href} className="contact-card" key={i}>
              <div className="icon">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.value}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}