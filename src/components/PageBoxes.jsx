// Home page wale pattern ka section, har page ke neeche.
const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=70`;
const boxes = [
  ["/shop", "◇", "Shop rugs", "1600166898405-da9535204843", "Browse by size, colour, material and weave."],
  ["/collections", "❖", "Collections", "1693578616322-c8abe6c7393d", "Find designs for each room in your home."],
  ["/custom-rugs", "✎", "Custom rugs", "1695632953654-78815eee7296", "Share your size and colours for a written quote."],
  ["/gallery", "▦", "Rug gallery", "1608724553456-89e963624dbb", "A closer look at pattern and texture."],
  ["/rug-buying-guide", "✦", "Buying guide", "1594040226829-7f251ab46d80", "Choose size, material and weave step by step."],
  ["/care-instructions", "❀", "Rug care", "1603913996638-c01100417b4a", "Simple steps to keep your rug looking good."],
  ["/contact", "✉", "Talk to us", "1534889156217-d643df14f14a", "Call, WhatsApp or send an enquiry."],
];
const strip = ["1572123979839-3749e9973aba", "1606885118474-c8baf907e998", "1671576563965-23993d69eb17", "1616395442106-1b927fee41cd", "1621700052663-f1170e9b26ec"];
const steps = [["Discover", "Share your room and needs"], ["Select", "Choose weave, size and colour"], ["Confirm", "Get the details in writing"], ["Enjoy", "Lay it down at home"]];

export default function PageBoxes({ path }) {
  const start = [...path].reduce((n, c) => n + c.charCodeAt(0), 0);
  const rest = boxes.filter(([href]) => href !== path);
  const shown = [0, 1, 2].map((i) => rest[(start + i) % rest.length]);
  return (
    <div className="lm lm-extra">
      <div className="lm-title"><span>Inspiration</span><h2>Rugs that make <em>a room.</em></h2></div>
      <div className="lm-strip">{strip.slice(0, 4).map((id) => <span className="vx-frame" key={id}><img src={u(id)} alt="Carpet inspiration" loading="lazy" /></span>)}</div>
      <div className="lm-title"><span>Keep exploring</span><h2>More ways to <em>find yours.</em></h2></div>
      <div className="lm-wrap lm-cards">
        {shown.map(([href, icon, title, image, text]) => (
          <a className="lm-card" href={href} key={href}><i aria-hidden="true">{icon}</i><img src={u(image)} alt={title} loading="lazy" /><h3>{title}</h3><p>{text}</p><span>Learn more →</span></a>
        ))}
      </div>
      <section className="lm-band">
        <div className="lm-title"><span>Our process</span><h2>A simple process. <em>A lovely result.</em></h2></div>
        <ol className="lm-wrap lm-steps">{steps.map(([t, d]) => <li key={t}><b>{t}</b>{d}</li>)}</ol>
      </section>
      <section className="lm-wrap lm-cta">
        <div><h2>Let’s find your rug.</h2><p>Tell us about your room and we will help with size, weave and colour.</p></div>
        <a href="/contact">Talk to us →</a>
      </section>
    </div>
  );
}
