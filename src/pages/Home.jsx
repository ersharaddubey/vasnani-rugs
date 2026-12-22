import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { products, rooms, weaves, banners, categories, artisans } from "../data/products";

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setSlide((s) => (s + 1) % banners.length), 5500);
    return () => clearTimeout(t);
  }, [slide, paused]);

  const bestsellers = products.filter((p) => p.badge === "Bestseller");
  const newArrivals = products.filter((p) => p.badge === "New" || p.badge === "Premium");
  const saleItems = products.filter((p) => p.badge === "Sale");
  const uniquePieces = products.filter((p) => p.unique || p.badge === "Premium");

  const heroSlides = [
    {
      title: "Timeless Handcrafted Rugs",
      subtitle: "Woven with generations of skill across Indian villages",
      cta: "Explore Collection",
      href: "/shop",
      eyebrow: "Vasnani Rugs",
    },
    {
      title: "40,000 Hands. One Story.",
      subtitle: "Every rug carries the name of the artisan who made it",
      cta: "Meet Our Artisans",
      href: "/about",
      eyebrow: "The Human Touch",
    },
    {
      title: "See It in Your Room",
      subtitle: "Visualise any rug in your space before you decide",
      cta: "Try Visualizer",
      href: "/shop",
      eyebrow: "Room Visualizer",
    },
    {
      title: "Made to Your Measure",
      subtitle: "Custom size, colour & pattern — designed with you",
      cta: "Start Custom Order",
      href: "/custom-rugs",
      eyebrow: "Bespoke Service",
    },
    {
      title: "One-of-a-Kind Pieces",
      subtitle: "Unique weaver-designed rugs you will not find elsewhere",
      cta: "View Unique Rugs",
      href: "/shop?badge=Premium",
      eyebrow: "Limited & Unique",
    },
  ];

  return (
    <main>
      <section
        className="hero"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {banners.map((src, i) => (
          <div
            key={i}
            className={`hero-slide ${i === slide ? "active" : ""}`}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
        <div className="hero-overlay">
          <div className="hero-content">
            <p className="hero-eyebrow">{heroSlides[slide].eyebrow}</p>
            <h1>{heroSlides[slide].title}</h1>
            <p className="hero-sub">{heroSlides[slide].subtitle}</p>
            <div className="hero-ctas">
              <a href={heroSlides[slide].href} className="btn-primary">
                {heroSlides[slide].cta}
              </a>
              <a href="/custom-rugs" className="btn-outline-light">
                Book Design Consultation
              </a>
            </div>
          </div>
        </div>
        <div className="hero-dots">
          {banners.map((_, i) => (
            <button
              key={i}
              className={i === slide ? "active" : ""}
              onClick={() => setSlide(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
        <button
          className="hero-nav prev"
          onClick={() => setSlide((s) => (s - 1 + banners.length) % banners.length)}
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button
          className="hero-nav next"
          onClick={() => setSlide((s) => (s + 1) % banners.length)}
          aria-label="Next slide"
        >
          ›
        </button>
      </section>

      <section className="trust-bar trust-bar-strong">
        <div className="trust-item">
          <span className="trust-icon">✦</span>
          <div>
            <strong>Free Shipping</strong>
            <span>On orders above ₹25,000</span>
          </div>
        </div>
        <div className="trust-item">
          <span className="trust-icon">◆</span>
          <div>
            <strong>Authenticity Certificate</strong>
            <span>Every handmade rug</span>
          </div>
        </div>
        <div className="trust-item">
          <span className="trust-icon">◇</span>
          <div>
            <strong>Bespoke Available</strong>
            <span>Size, colour & pattern</span>
          </div>
        </div>
        <div className="trust-item">
          <span className="trust-icon">○</span>
          <div>
            <strong>Easy Returns</strong>
            <span>30-day try-at-home</span>
          </div>
        </div>
        <div className="trust-item">
          <span className="trust-icon">◎</span>
          <div>
            <strong>100% Handmade</strong>
            <span>By skilled artisans</span>
          </div>
        </div>
      </section>

      <section className="section category-tiles-section">
        <div className="section-header">
          <p className="eyebrow">Shop by style</p>
          <h2>Find your language of design</h2>
        </div>
        <div className="category-tiles">
          {categories.map((c) => (
            <a key={c.name} href={c.href} className="category-tile">
              <span className="tile-name">{c.name}</span>
              <span className="tile-hint">{c.hint}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="section rooms-section" id="rooms">
        <div className="section-header">
          <p className="eyebrow">Explore</p>
          <h2>Shop by Room</h2>
        </div>
        <div className="rooms-grid">
          {rooms.map((room) => (
            <a key={room.name} href={`/shop?room=${encodeURIComponent(room.name)}`} className="room-card">
              <img src={room.image} alt={room.name} loading="lazy" />
              <div className="room-info">
                <h3>{room.name}</h3>
                <span>{room.count} designs</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="visualizer-promo">
        <div className="visualizer-promo-inner">
          <div className="visualizer-copy">
            <p className="eyebrow">See before you buy</p>
            <h2>Place any rug in your room</h2>
            <p>
              Upload a photo of your space or use our room mockups. Adjust size, lighting and
              placement so you can feel confident before you order.
            </p>
            <div className="visualizer-actions">
              <a href="/shop" className="btn-primary">
                Open Visualizer
              </a>
              <a href="/size-guide" className="btn-outline">
                Size Guide & Room Calculator
              </a>
            </div>
          </div>
          <div className="visualizer-preview">
            <div className="visualizer-frame">
              <span className="visualizer-label">Room Preview</span>
              <p>Upload photo · Adjust size · Change lighting</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="bestsellers">
        <div className="section-header">
          <p className="eyebrow">Most Loved</p>
          <h2>Bestsellers</h2>
        </div>
        <div className="products-grid">
          {bestsellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="artisan-band" id="artisans">
        <div className="artisan-band-header">
          <p className="eyebrow">The people behind the weave</p>
          <h2>Every rug has a name attached to it</h2>
          <p className="artisan-intro">
            We work with skilled weavers across Rajasthan, Uttar Pradesh and beyond.
            Traceability is not a marketing line — it is how we honour the hands that make each piece.
          </p>
        </div>
        <div className="artisan-grid">
          {artisans.map((a) => (
            <article key={a.name} className="artisan-card">
              <div className="artisan-avatar">{a.name.charAt(0)}</div>
              <h3>{a.name}</h3>
              <p className="artisan-meta">{a.village} · {a.craft} · {a.years}+ years</p>
              <blockquote>“{a.quote}”</blockquote>
            </article>
          ))}
        </div>
        <div className="artisan-cta">
          <a href="/about" className="btn-outline">
            Full artisan stories
          </a>
          <a href="/sustainability" className="btn-primary">
            Fair trade & impact
          </a>
        </div>
      </section>

      <section className="story-band" id="about">
        <div className="story-content">
          <p className="eyebrow">Our Story</p>
          <h2>
            Some rugs cover the floor.
            <br />
            Ours tell a story.
          </h2>
          <p>
            Vasnani Rugs is rooted in the rich weaving traditions of India.
            Every carpet is handcrafted by skilled artisans who have perfected
            their craft over generations. We believe a rug is more than décor —
            it is the foundation of a home.
          </p>
          <a href="/about" className="btn-outline">
            Discover the Craft
          </a>
        </div>
      </section>

      <section className="section" id="new">
        <div className="section-header">
          <p className="eyebrow">Just In</p>
          <h2>New Arrivals</h2>
        </div>
        <div className="products-grid">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="section unique-section" id="unique">
        <div className="section-header">
          <p className="eyebrow">One of a kind</p>
          <h2>Unique & Premium Pieces</h2>
          <p className="section-intro">
            Weaver-designed rugs with character you will not find in mass production.
          </p>
        </div>
        <div className="products-grid">
          {uniquePieces.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="section craft-section" id="craft">
        <div className="section-header">
          <p className="eyebrow">Technique</p>
          <h2>The Craft Behind Every Rug</h2>
        </div>
        <div className="craft-grid">
          {weaves.map((w) => (
            <div key={w.name} className="craft-card">
              <h3>{w.name}</h3>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sample-bespoke-band">
        <div className="sample-card">
          <p className="eyebrow">Feel the quality</p>
          <h3>Order free colour samples</h3>
          <p>Small swatches of our most popular weaves and colours, delivered to your door.</p>
          <a href="/contact?subject=Sample%20request" className="btn-primary">
            Request samples
          </a>
        </div>
        <div className="bespoke-card">
          <p className="eyebrow">Your design</p>
          <h3>Bespoke configurator</h3>
          <p>Choose size, palette, pattern direction and material. We will send a quote and timeline.</p>
          <a href="/custom-rugs" className="btn-outline">
            Start designing
          </a>
        </div>
      </section>

      <section className="section" id="sale">
        <div className="section-header">
          <p className="eyebrow">Limited Time</p>
          <h2>On Sale</h2>
        </div>
        <div className="products-grid">
          {saleItems.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="section" id="shop">
        <div className="section-header">
          <p className="eyebrow">Collection</p>
          <h2>All Rugs</h2>
        </div>
        <div className="products-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="showroom-section" id="showroom">
        <div className="showroom-content">
          <p className="eyebrow">Visit Us</p>
          <h2>Experience the Texture</h2>
          <p>
            Explore our rug collection and contact the team to discuss product details,
            custom requirements or arranging a visit. We will confirm the relevant
            information with you before you make plans.
          </p>
          <a className="btn-outline" href="/locations">
            Location information
          </a>
          <a className="btn-primary showroom-contact-cta" href="/contact">
            Contact our team
          </a>
        </div>
      </section>

      <section className="section home-discovery-section" id="design-library">
        <div className="section-header">
          <p className="eyebrow">A considered choice</p>
          <h2>Find the right rug for your life</h2>
          <p className="section-intro">
            A beautiful rug begins with the right balance of size, fibre, construction and the way you use your space.
          </p>
        </div>
        <div className="home-discovery-grid">
          <a className="home-discovery-card" href="/rug-buying-guide">
            <span>01 / THE STARTING POINT</span>
            <h3>The complete buying guide</h3>
            <p>Work through the details that matter before choosing a rug.</p>
            <b>Make a confident choice ↗</b>
          </a>
          <a className="home-discovery-card" href="/rug-materials">
            <span>02 / THE MATERIAL</span>
            <h3>Understand every fibre</h3>
            <p>Compare wool, cotton, silk, natural fibres and practical alternatives.</p>
            <b>Explore materials ↗</b>
          </a>
          <a className="home-discovery-card" href="/rug-placement">
            <span>03 / THE ROOM</span>
            <h3>Get the proportions right</h3>
            <p>Plan placement around furniture, movement and the feeling you want.</p>
            <b>Find your layout ↗</b>
          </a>
        </div>
      </section>

      <section className="home-craft-story">
        <div className="home-craft-copy">
          <p className="eyebrow">Made with intention</p>
          <h2>Every weave has its own character.</h2>
          <p>
            From the rhythm of a hand knot to the clean structure of a flat weave, construction
            shapes how a rug looks, feels and lives with you.
          </p>
          <a className="btn-outline" href="/weaving-techniques">
            Discover the techniques
          </a>
        </div>
        <div className="home-craft-steps">
          <a href="/weaving-techniques">
            <span>01</span>
            <b>Hand knotted</b>
            <small>Patiently tied, richly detailed.</small>
          </a>
          <a href="/weaving-techniques">
            <span>02</span>
            <b>Hand tufted</b>
            <small>Comfort with expressive texture.</small>
          </a>
          <a href="/weaving-techniques">
            <span>03</span>
            <b>Hand loom</b>
            <small>Structured, refined character.</small>
          </a>
          <a href="/weaving-techniques">
            <span>04</span>
            <b>Flat weave</b>
            <small>Light, versatile and reversible.</small>
          </a>
        </div>
      </section>

      <section className="section home-journal-section">
        <div className="section-header">
          <p className="eyebrow">Notes for thoughtful spaces</p>
          <h2>From the rug journal</h2>
        </div>
        <div className="home-journal-grid">
          <a href="/rug-styles">
            <span>STYLE NOTES / 01</span>
            <h3>Patterns that shape a room</h3>
            <p>Explore traditional, geometric, abstract and understated designs.</p>
            <b>Explore styles ↗</b>
          </a>
          <a href="/care-instructions">
            <span>CARE NOTES / 02</span>
            <h3>Keep the beauty going</h3>
            <p>Simple care habits to help protect texture, colour and finish.</p>
            <b>Read care advice ↗</b>
          </a>
          <a href="/interior-design-guide">
            <span>DESIGN NOTES / 03</span>
            <h3>Specify with confidence</h3>
            <p>A practical checklist for designers, architects and project teams.</p>
            <b>Open design guide ↗</b>
          </a>
        </div>
      </section>
    </main>
  );
}
