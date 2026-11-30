import { useState, useEffect, useRef } from 'react';
import './Stats.css';

const statsData = [
  { target: 15000, label: 'Lives Touched' },
  { target: 6, label: 'Focus Areas' },
  { target: 120, label: 'Communities Served' },
  { target: 500, label: 'Active Volunteers' },
];

function Counter({ target }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const start = performance.now();
          const animate = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
            else setCount(target);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <h2 ref={ref} className="counter">
      {count.toLocaleString()}+
    </h2>
  );
}

export default function Stats() {
  return (
    <section className="stats" id="impact">
      <div className="container stats-grid">
        {statsData.map((s, i) => (
          <div className="stat" key={i}>
            <Counter target={s.target} />
            <p>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}