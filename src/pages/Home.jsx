const img = (n) => `${import.meta.env.BASE_URL}home/${n}.jpg`;

const features = [
  ["Vasanani Modern Rug", "modern", "/shop", "The Vasanani Modern Rug is a testament to contemporary design and craftsmanship in the realm of interior decor. Renowned for its intricate patterns, vibrant colors, and luxurious texture, the Vasanani Modern Rug blends traditional weaving techniques with modern aesthetics, making it a standout piece in any space."],
  ["Vasanani Hand Knotted Rug", "knotted", "/shop?weave=Hand%20Knotted", "The term \"Vasanani Hand Knotted Rug\" likely refers to a specific type or brand of hand-knotted rug. Unfortunately, without more context or specific details, it's challenging to provide exact information about this particular rug."],
  ["Vasanani Tufted Rug", "modern", "/shop?weave=Hand%20Tufted", "A Vasanani Tufted Rug typically refers to a rug that is made using a tufting technique rather than the traditional hand-knotting method. Tufted rugs are created by punching strands of yarn through a woven fabric base using a handheld tool, which forms loops or cut piles."],
  ["Customize Your Dream Rug Today !", "custom", "/custom-rugs", "\"Transform your space with a custom rug tailored to your unique style and specifications. From selecting the perfect size, shape, and color palette to choosing intricate patterns or textures, our customization options ensure your rug complements your decor seamlessly. Whether you envision a bold centerpiece or a subtle accent, our expert craftsmen will bring your vision to life with attention to detail and quality materials. Enhance comfort and elevate your home with a rug that reflects your personality and enhances every room. Explore endless possibilities and create a rug that's as distinctive as you are. Start designing your dream rug today and make your home truly yours.\""],
];
const bath = "Small rugs or mats are used in bathrooms near sinks, showers, or tubs to prevent slipping and to absorb water";
const dine = "Rugs under dining tables can anchor the space and protect the floor from spills. They also add a decorative element to the dining area";
const rooms = [
  ["Living Rooms", "living", "/shop?room=Living%20Room", "Rugs are often used in living rooms and bedrooms to add warmth, comfort, and style. They can define seating areas or provide a soft surface to walk on."],
  ["Bedrooms", "bedroom", "/shop?room=Bedroom", bath + "."],
  ["Hallways", "hallway", "/shop?room=Hallway", dine],
  ["Dining Rooms", "dining", "/shop?room=Dining%20Room", dine],
  ["Bathrooms", "bathroom", "/contact?subject=Bathroom%20rugs", bath],
  ["Stairs", "stairs", "/contact?subject=Stair%20runners", "Stair runners provide traction and reduce the risk of slipping, especially on hardwood or smooth stair surfaces."],
];

export default function Home() {
  return (
    <main className="vh">
      <section className="vh-hero">
        <div className="vh-wrap vh-hero-grid">
          <div>
            <h1>Find The Best, Rug For Your House And Villas</h1>
            <p>Transform your space with a customized rug tailored to your taste. Choose from a variety of designs, colors, sizes, and textures to complement your décor and lifestyle.</p>
            <div className="vh-buttons"><a className="vh-btn green" href="/contact?subject=Booking">Book Now</a><a className="vh-btn outline" href="/contact">Contact Us</a></div>
          </div>
          <img src={img("hero")} alt="Artisans washing a rug" />
        </div>
      </section>
      <div className="vh-title"><h2>Explore Our Rug Collection</h2><p>Secure Your Perfect Carpet Before This Offer Disappears!</p></div>
      {features.map(([title, image, href, text], i) => (
        <section className={`vh-wrap vh-feature ${i % 2 ? "flip" : ""}`} key={title}>
          <div className="vh-copy"><h2>{title}</h2><p>{text}</p><div className="vh-buttons"><a className="vh-btn red" href={href}>Read More</a><a className="vh-btn soft" href="/contact">Contact us</a></div></div>
          <img src={img(image)} alt={title} />
        </section>
      ))}
      <div className="vh-title deals"><h2>Shop Incredible Deals on Rugs Today!</h2><p>Secure Your Perfect Carpet Before This Offer Disappears !</p></div>
      <div className="vh-wrap vh-rooms">
        {rooms.map(([title, image, href, text]) => <a href={href} key={title}><img src={img(image)} alt={title} /><h3>{title}</h3><p>{text}</p></a>)}
      </div>
    </main>
  );
}
