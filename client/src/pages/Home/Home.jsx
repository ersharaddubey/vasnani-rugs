import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Product from "../../components/home/Products/Product";
import { paginationItems } from "../../constants";
import scene0 from "../../assets/rugs/scene0.jpg";
import scene1 from "../../assets/rugs/scene1.jpg";
import scene2 from "../../assets/rugs/scene2.jpg";

const slides = [
  [scene0, "Rugs tied by hand, one knot at a time", "/shop", "Shop rugs"],
  [scene1, "Colour that warms a room", "/offer", "View offers"],
  [scene2, "Your size, your colours", "/contact", "Ask for a custom rug"],
];
const rooms = ["Living room", "Dining room", "Bedroom", "Kids room", "Hallway"];

const Home = () => {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((i + 1) % slides.length), 5000);
    return () => clearTimeout(t);
  }, [i, paused]);
  const [img, title, to, label] = slides[i];
  return (
    <div>
      <section className="relative bg-cover bg-[position:68%_bottom] min-h-[460px] aspect-[1400/620] w-full" style={{ backgroundImage: `url(${img})` }}>
        <div className="absolute left-[5%] top-6 max-w-[min(430px,90%)] bg-white/95 p-6">
          <h1 className="font-titleFont text-3xl md:text-4xl text-primary mb-4">{title}</h1>
          <Link to={to} className="inline-block bg-accent text-white px-6 py-3 font-bold">{label}</Link>
        </div>
      </section>
      <div className="flex justify-center gap-2 py-3">
        {slides.map((s, k) => (
          <button key={s[1]} aria-label={`Slide ${k + 1}`} onClick={() => setI(k)} className={`w-8 h-8 border border-border ${k === i ? "bg-accent text-white" : ""}`}>{k + 1}</button>
        ))}
        <button onClick={() => setPaused(!paused)} className="px-3 border border-border">{paused ? "Play" : "Pause"}</button>
      </div>
      <div className="max-w-container mx-auto px-4 pb-16">
        <h2 className="font-titleFont text-3xl text-center text-primary my-8">Shop by room</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {rooms.map((r) => (
            <Link key={r} to={`/shop?cat=${encodeURIComponent(r)}`} className="border border-border border-b-4 border-b-accent py-8 text-center font-titleFont text-lg">{r}</Link>
          ))}
        </div>
        <h2 className="font-titleFont text-3xl text-center text-primary my-8">New in</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lgl:grid-cols-4 gap-6">
          {paginationItems.slice(-4).map((p) => <Product key={p._id} {...p} />)}
        </div>
      </div>
    </div>
  );
};
export default Home;
