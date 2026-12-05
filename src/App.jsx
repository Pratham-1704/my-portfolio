import { useState, useEffect } from 'react';

// ---------- EDIT THIS SECTION: your details ----------
const SITE = {
  name: "Tukaram Sidruk Senior Developer", // your business name
  tagline: "We build things that work for your customers.",
  intro: "A short line about who you are and who you help. Replace this with one or two sentences clients can understand at a glance.",
  email: "tukaramsid5095@gmail.com",
  phone: "+91 8767622095",
  city: "kasarutale, India",
  stats: [["Projects delivered", "40+"], ["Years working", "6"], ["Repeat clients", "70%"]],
};

const SERVICES = [
  { title: "Websites", text: "Fast, clear sites that explain what you do and bring in enquiries." },
  { title: "Portfolios", text: "Showcase your work with a professional portfolio that highlights your skills and achievements." },
  { title: "Seo Optimization", text: "Improve your website's visibility in search engine results and drive more organic traffic." },
];

const TESTIMONIALS = [
  { quote: "They understood our business quickly and delivered on the date they promised.", who: "Client name, Company" },
  { quote: "Our customers now find everything they need without calling us first.", who: "Client name, Company" },
];

// Add `image: "/images/your-photo.jpg"` (file in public/images) to show a real photo instead of the colour cover.
const PROJECTS = [
  { title: "Riverside Café Rebrand", cat: "Branding", year: 2026, client: "Riverside Café", summary: "New identity, signage and menu design for a neighbourhood café.", role: "Brand strategy, logo, print", result: "Weekday footfall up 28% in three months.", c: ["#2b4eff", "#ffb703", "#ff6b6b"] },
  { title: "Orbit Delivery App", cat: "Software", year: 2026, client: "Orbit Logistics", summary: "A driver and dispatcher app that replaces paper route sheets.", role: "Product design, React front end", result: "Missed deliveries cut by 40%.", c: ["#06d6a0", "#14213d", "#ffd166"] },
  { title: "Harbor Law Website", cat: "Web", year: 2025, client: "Harbor & Rao", summary: "A clear, fast site that explains services and books consultations.", role: "Design, development, copy", result: "Online enquiries doubled.", c: ["#14213d", "#2b4eff", "#e8edf6"] },
  /*{ title: "GreenGrid Dashboard", cat: "Software", year: 2025, client: "GreenGrid Energy", summary: "Live energy usage dashboard for facility managers.", role: "Data visualisation, front end", result: "Adopted by 120 sites.", c: ["#2a9d8f", "#e9c46a", "#264653"] },
  { title: "Kite Festival Campaign", cat: "Branding", year: 2025, client: "City Tourism Board", summary: "Posters, social media and wayfinding for a three-day festival.", role: "Campaign design", result: "18,000 attendees.", c: ["#ef476f", "#ffd166", "#118ab2"] },
  { title: "Atlas Online Store", cat: "Web", year: 2024, client: "Atlas Handicrafts", summary: "A store that lets artisans list and ship their own products.", role: "E-commerce build, payments", result: "First 500 orders in 60 days.", c: ["#8338ec", "#ff006e", "#ffbe0b"] },*/
];
// ---------- end of editable section ----------

function Cover({ p, n }) {
  if (p.image) return <img className="cover" src={p.image} alt={p.title} loading="lazy" />;
  const s = n % 3, c = p.c;
  return (
    <div className="cover" style={{ background: c[0] }} aria-hidden="true">
      <i style={{ width: s === 0 ? 170 : 120, height: s === 0 ? 170 : 120, borderRadius: "50%", background: c[1], right: -30, top: -30 }} />
      <i style={{ width: 150, height: 150, background: c[2], left: s === 1 ? "40%" : 24, bottom: s === 2 ? -40 : -20, transform: `rotate(${s * 18 + 12}deg)` }} />
      <i style={{ width: "100%", height: 10, background: c[1], left: 0, bottom: s === 1 ? 60 : 30 }} />
    </div>
  );
}

function Detail({ p, onClose }) {
  return (
    <div className="detail" role="region" aria-label={`${p.title} details`}>
      <div><h3>{p.title}</h3><p>{p.summary}</p></div>
      <dl>
        <dt>Client</dt><dd>{p.client}</dd>
        <dt>What we did</dt><dd>{p.role}</dd>
        <dt>Result</dt><dd>{p.result}</dd>
      </dl>
      <button className="close" onClick={onClose}>Close project</button>
    </div>
  );
}

function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = e => {
    e.preventDefault();
    const body = `${f.message}\n\nFrom: ${f.name} (${f.email})`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Project enquiry from " + f.name)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <form className="contact" onSubmit={submit}>
      <label>Your name<input required value={f.name} onChange={set("name")} autoComplete="name" /></label>
      <label>Your email<input required type="email" value={f.email} onChange={set("email")} autoComplete="email" /></label>
      <label className="full">What do you need?<textarea required rows="4" value={f.message} onChange={set("message")} /></label>
      <button className="btn" type="submit">Send enquiry</button>
      {sent && <p className="note" role="status">Your email app should open with the message ready to send.</p>}
    </form>
  );
}

export default function App() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null);
  const [cols, setCols] = useState(3);
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    const calc = () => setCols(window.innerWidth > 1000 ? 3 : window.innerWidth > 680 ? 2 : 1);
    const esc = e => e.key === "Escape" && setOpen(null);
    calc();
    window.addEventListener("resize", calc);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("resize", calc); window.removeEventListener("keydown", esc); };
  }, []);

  useEffect(() => {
    if (theme) document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const dark = theme ? theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(dark ? "light" : "dark");
  };

  const cats = ["All", ...new Set(PROJECTS.map(p => p.cat))];
  const list = PROJECTS.map((p, i) => ({ ...p, i })).filter(p => filter === "All" || p.cat === filter);
  const openIndex = list.findIndex(p => p.i === open);
  const insertAt = openIndex < 0 ? -1 : Math.min(list.length, (Math.floor(openIndex / cols) + 1) * cols);

  const items = [];
  list.forEach((p, k) => {
    if (k === insertAt) items.push(<Detail key="detail" p={PROJECTS[open]} onClose={() => setOpen(null)} />);
    items.push(
      <button key={p.i} className="card" aria-expanded={open === p.i} onClick={() => setOpen(open === p.i ? null : p.i)}>
        <Cover p={p} n={p.i} />
        <div className="meta"><h3>{p.title}</h3><span>{p.cat}, {p.year}</span></div>
      </button>
    );
  });
  if (insertAt === list.length && openIndex >= 0) items.push(<Detail key="detail" p={PROJECTS[open]} onClose={() => setOpen(null)} />);

  return (
    <>
      <header className="top">
        <div className="wrap bar">
          <b>{SITE.name}</b>
          <nav>
            <a href="#work">Work</a><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a>
            <button className="theme" onClick={toggleTheme} aria-label="Switch light or dark theme">Theme</button>
          </nav>
        </div>
      </header>
      <main className="wrap">
        <div className="hero">
          <h1>{SITE.tagline}</h1>
          <p>{SITE.intro}</p>
          <a className="btn" href="#work">See our projects</a>
        </div>

        <section id="work" style={{ paddingTop: 24 }}>
          <h2>Selected projects</h2>
          <div className="filters" role="group" aria-label="Filter projects">
            {cats.map(c => <button key={c} aria-pressed={filter === c} onClick={() => { setFilter(c); setOpen(null); }}>{c}</button>)}
          </div>
          <div className="grid">{items}</div>
        </section>

        <section id="services">
          <h2>What we do</h2>
          <div className="services">
            {SERVICES.map(s => <div key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>)}
          </div>
        </section>

        <section id="about">
          <h2>About us</h2>
          <div className="about">
            <div>
              <p>Tell clients who you are, how long you have been working, and what makes your approach different. Two short paragraphs are enough.</p>
              <p>Mention the kinds of clients you work with and how a project usually starts.</p>
            </div>
            <div className="facts">
              {SITE.stats.map(([a, b]) => <div key={a}><b>{a}</b><span>{b}</span></div>)}
              <div><b>Based in</b><span>{SITE.city}</span></div>
            </div>
          </div>
        </section>

        <section>
          <h2>What clients say</h2>
          <div className="quotes">
            {TESTIMONIALS.map(t => <blockquote key={t.quote}><p>{t.quote}</p><cite>{t.who}</cite></blockquote>)}
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap foot">
          <div>
            <h2>Have a project in mind?</h2>
            <p>Tell us what you need and we will reply within two working days.</p>
            <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a><br />{SITE.phone}</p>
          </div>
          <ContactForm />
        </div>
        <div className="wrap"><small>© {new Date().getFullYear()} {SITE.name}</small></div>
      </footer>
    </>
  );
}
