export default function Footer() {
  return <footer className="footer">
    <div className="footer-top">
      <div className="footer-brand">
        <a href="/" className="logo"><span className="logo-main">Vasnani</span><span className="logo-sub">Rugs</span></a>
        <p>Premium handcrafted carpets & rugs. Explore designs, compare sizes and enquire about the right rug for your space.</p>
        <div className="socials"><a href="/contact" aria-label="Instagram contact">IG</a><a href="/contact" aria-label="Facebook contact">FB</a><a href="/contact" aria-label="Pinterest contact">PI</a></div>
      </div>
      <div className="footer-links">
        <div><h4>Shop</h4><a href="/shop">All Rugs</a><a href="/shop?badge=Bestseller">Bestsellers</a><a href="/shop?badge=New">New Arrivals</a><a href="/shop?badge=Sale">Sale</a><a href="/collections">Collections</a></div>
        <div><h4>Help</h4><a href="/size-guide">Size Guide</a><a href="/care-instructions">Care Instructions</a><a href="/shipping-returns">Shipping & Returns</a><a href="/faqs">FAQs</a><a href="/contact">Contact</a></div>
        <div><h4>Company</h4><a href="/about">Our Story</a><a href="/about">The Craft</a><a href="/contact">Showroom enquiries</a><a href="/privacy">Privacy Policy</a><a href="/terms">Terms & Conditions</a></div>
      </div>
      <div className="footer-newsletter"><h4>Stay in the loop</h4><p>Ask us about new collections and product availability.</p><a className="btn-outline" href="/contact">Get in touch</a></div>
    </div>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} Vasnani Rugs. All rights reserved.</p><p><a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></p></div>
  </footer>;
}