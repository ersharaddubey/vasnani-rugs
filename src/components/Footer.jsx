export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-top">
        <div className="footer-brand">
          <a href="#" className="logo">
            <span className="logo-main">Vasnani</span>
            <span className="logo-sub">Rugs</span>
          </a>
          <p>
            Premium handcrafted carpets & rugs from the heart of India.
            Every piece tells a story of tradition, skill and beauty.
          </p>
          <div className="socials">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Pinterest">PI</a>
            <a href="#" aria-label="WhatsApp">WA</a>
          </div>
        </div>

        <div className="footer-links">
          <div>
            <h4>Shop</h4>
            <a href="#shop">All Rugs</a>
            <a href="#bestsellers">Bestsellers</a>
            <a href="#new">New Arrivals</a>
            <a href="#sale">Sale</a>
          </div>
          <div>
            <h4>Help</h4>
            <a href="#">Size Guide</a>
            <a href="#">Care Instructions</a>
            <a href="#">Shipping & Returns</a>
            <a href="#">FAQs</a>
          </div>
          <div>
            <h4>Company</h4>
            <a href="#about">Our Story</a>
            <a href="#craft">The Craft</a>
            <a href="#showroom">Showroom</a>
            <a href="#contact">Contact</a>
          </div>
        </div>

        <div className="footer-newsletter">
          <h4>Stay in the loop</h4>
          <p>New collections, exclusive offers & styling tips.</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your email" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Vasnani Rugs. All rights reserved.</p>
        <p>Demo store · Sample product photos from The Met (public domain)</p>
      </div>
    </footer>
  );
}
