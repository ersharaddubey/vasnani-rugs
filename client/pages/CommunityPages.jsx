import { products } from "../data/products";

const Page = ({ eyebrow, title, intro, children }) => (
  <main className="store-page">
    <header className="store-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-intro">{intro}</p>
    </header>
    {children}
  </main>
);

const destinations = [
  ["pinterest", "Pinterest", "Colour boards, room fragments and pattern close-ups — useful when you are still deciding scale and palette."],
  ["instagram", "Instagram", "Texture, edge detail and how rugs sit with everyday furniture."],
  ["houzz", "Houzz", "Project-led placement ideas for living, dining and hospitality layouts."],
  ["linkedin", "LinkedIn", "Trade notes, collaborations and professional project conversations."],
  ["facebook", "Facebook", "Studio updates and highlights from recent work."],
];

const conversations = [
  ["whatsapp", "WhatsApp", "Fast product questions, size checks and custom brief sketches — +91 9119602103 / +91 7042537799."],
  ["telegram", "Telegram", "Concise updates when you prefer a lightweight chat channel."],
  ["x", "X", "Short announcements and design observations."],
  ["reddit", "Reddit", "Longer questions about materials, care and layout — we point back to verified product facts."],
  ["threads", "Threads", "Casual notes on colour, weave and rooms in progress."],
];

export function Portfolio() {
  return (
    <Page
      eyebrow="THE VASANANI EDIT / PORTFOLIO"
      title="A world of texture and considered spaces"
      intro="Use this directory to move between gallery views, project thinking and the live collection — without leaving the site."
    >
      <div className="community-intro-panel">
        <span>THE VISUAL DIRECTORY</span>
        <h2>One point of entry. Many ways to explore.</h2>
        <p>Browse rugs, room ideas and project notes. When you are ready for numbers and construction detail, open a product page or send a brief.</p>
        <a className="btn-primary" href="/gallery">Explore the rug gallery</a>
      </div>
      <div className="community-card-grid">
        {destinations.map(([id, name, desc], i) => (
          <article className="community-card" id={id} key={id}>
            <span>PORTFOLIO / 0{i + 1}</span>
            <h2>{name}</h2>
            <p>{desc}</p>
            <a href={i === 2 ? "/projects" : i === 3 ? "/wholesale" : "/gallery"}>Explore related work ↗</a>
          </article>
        ))}
      </div>
      <section className="community-feature">
        <div>
          <span>THE COLLECTION</span>
          <h2>See the details up close.</h2>
          <p>Compare weave, material and proportion, then open full product information for pieces that fit your brief.</p>
          <a className="btn-outline" href="/shop">View all rugs</a>
        </div>
        <div className="community-mini-gallery">
          {products.slice(0, 3).map((p) => (
            <a href={"/product/" + p.id} key={p.id}>
              <img src={p.image} alt={p.name} />
              <b>{p.name}</b>
            </a>
          ))}
        </div>
      </section>
    </Page>
  );
}

export function Conversations() {
  return (
    <Page
      eyebrow="Talk with the studio"
      title="Conversation channels"
      intro="Choose the channel that fits the question — quick size checks on WhatsApp, or a full project brief by email and form."
    >
      <div className="community-card-grid">
        {conversations.map(([id, name, desc], i) => (
          <article className="community-card" id={id} key={id}>
            <span>DESK / 0{i + 1}</span>
            <h2>{name}</h2>
            <p>{desc}</p>
            <a href="/contact">Continue on contact form ↗</a>
          </article>
        ))}
      </div>
      <section className="community-feature">
        <div>
          <span>DIRECT LINES</span>
          <h2>Prefer a phone call?</h2>
          <p>WhatsApp or call +91 9119602103 / +91 7042537799. Email Contact@vasanani.com with room photos and measurements for a considered reply.</p>
          <a className="btn-primary" href="/contact">Open contact page</a>
        </div>
      </section>
    </Page>
  );
}

export function RugResources() {
  const links = [
    ["/rug-buying-guide", "Buying guide", "Measure, choose construction, confirm fibre — a clear sequence before you pay."],
    ["/rug-materials", "Materials", "Wool, silk, cotton, plant fibres and blends explained by room use."],
    ["/weaving-techniques", "Weaving techniques", "Hand-knotted, hand-tufted and flatweave — structure, feel and timelines."],
    ["/rug-placement", "Size & placement", "Living, dining, bedroom and hallway layouts that actually work."],
    ["/care-instructions", "Care instructions", "Vacuuming, spills, rotation and storage."],
    ["/size-guide", "Size guide", "Common dimensions and where they tend to fit."],
  ];
  return (
    <Page
      eyebrow="Learn"
      title="Rug resources"
      intro="Guides written so you can specify and care for a handmade rug with fewer surprises."
    >
      <div className="guide-card-grid">
        {links.map(([href, title, body]) => (
          <article className="guide-card" key={href}>
            <h3>{title}</h3>
            <p>{body}</p>
            <a href={href}>Open guide ↗</a>
          </article>
        ))}
      </div>
    </Page>
  );
}
