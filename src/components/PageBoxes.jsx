// "Shop by room" jaisa box section, har page ke neeche.
const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=70`;
const boxes = [
  ["/shop", "Shop rugs", "1600166898405-da9535204843", "Browse by size, colour, material and weave."],
  ["/collections", "Collections", "1693578616322-c8abe6c7393d", "Find designs for each room in your home."],
  ["/custom-rugs", "Custom rugs", "1695632953654-78815eee7296", "Share your size and colours for a written quote."],
  ["/rug-buying-guide", "Buying guide", "1594040226829-7f251ab46d80", "Choose size, material and weave step by step."],
  ["/care-instructions", "Rug care", "1603913996638-c01100417b4a", "Simple steps to keep your rug looking good."],
  ["/contact", "Talk to us", "1534889156217-d643df14f14a", "Call, WhatsApp or send an enquiry."],
];

export default function PageBoxes({ path }) {
  const start = [...path].reduce((n, c) => n + c.charCodeAt(0), 0);
  const rest = boxes.filter(([href]) => href !== path);
  const shown = [0, 1, 2].map((i) => rest[(start + i) % rest.length]);
  return (
    <section className="page-boxes">
      <h2>Keep exploring</h2>
      <p>More ways to choose, order and care for your rug.</p>
      <div className="box-grid">
        {shown.map(([href, title, image, text]) => (
          <a className="box" href={href} key={href}><img src={u(image)} alt="" loading="lazy" /><h3>{title}</h3><p>{text}</p></a>
        ))}
      </div>
    </section>
  );
}
