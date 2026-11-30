import './Programs.css';

const programs = [
  { icon: '🏥', title: 'Health', desc: 'Medical camps, health awareness, and access to basic healthcare for underserved families.' },
  { icon: '🛡️', title: 'Child Protection', desc: 'Safeguarding children from abuse, exploitation, and neglect — building safe futures.' },
  { icon: '👩', title: 'Women Empowerment', desc: 'Skills training, awareness, and support to help women become independent and confident.' },
  { icon: '♿', title: 'Disabled Support', desc: 'Assistive care, inclusion programs, and dignity for people living with disabilities.' },
  { icon: '🎓', title: 'Education', desc: 'Free schooling support, scholarships, and learning opportunities for underprivileged children.' },
  { icon: '🏘️', title: 'Community Welfare', desc: 'Food drives, emergency relief, and grassroots initiatives that uplift entire communities.' },
];

export default function Programs() {
  return (
    <section className="programs" id="programs">
      <div className="container">
        <p className="section-tag center">What We Do</p>
        <h2 className="section-title center">Our Focus Areas</h2>
        <p className="section-intro center">
          Six pillars of service — one mission: helping people live better lives.
        </p>
        <div className="program-grid">
          {programs.map((p, i) => (
            <div className="program-card" key={i}>
              <div className="icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}