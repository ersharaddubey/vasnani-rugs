import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Product from "../../components/home/Products/Product";
import { paginationItems as items } from "../../constants";
import { banners, photos } from "../../lib/photos";

const slides = [[banners[0], "The Holiday Edit", "/shop", "Shop now"], [banners[1], "Colour for every floor", "/offer", "View offers"], [banners[2], "Made in your size", "/contact", "Start custom"]];
const rooms = [["Living room", photos[0]], ["Dining room", photos[5]], ["Bedroom", photos[3]], ["Kids room", photos[4]], ["Hallway", photos[1]]];
const styles = [["Floral", 1], ["Abstract", 8], ["Geometric", 10], ["Stripes", 11], ["Medallion", 6]];
const weaves = [["Hand knotted", "Each knot is tied by hand onto the warp."], ["Hand tufted", "Soft underfoot and quicker to make."], ["Hand loom", "A tight, refined loom weave."], ["Flat weave", "No pile, light and reversible."]];
const faqs = [["Which size suits a living room?", "Keep at least the front legs of each seat on the rug."], ["Do wool rugs shed?", "Some loose fibre is normal in the first months."], ["Can I order a custom size?", "Yes, send your size and colours from the Custom page."]];
const h2 = "font-titleFont text-3xl text-center text-primary mt-16 mb-8 uppercase tracking-widest";

const Home = () => {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const row = useRef(null);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((i + 1) % slides.length), 5000);
    return () => clearTimeout(t);
  }, [i, paused]);
  const [img, title, to, label] = slides[i];
  const move = (d) => row.current.scrollBy({ left: d * 320, behavior: "smooth" });
  return (
    <div>
      <section className="relative w-full min-h-[440px] aspect-[1400/620] bg-cover bg-center bg-primary" style={{ backgroundImage: `url(${img})` }}>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-black/30">
          <h1 className="inline-block bg-white/95 px-8 py-3 font-titleFont text-2xl md:text-4xl text-primary">{title}</h1>
          <div><Link to={to} className="inline-block mt-3 bg-primary text-white px-8 py-3 text-sm uppercase tracking-widest">{label}</Link></div>
        </div>
      </section>
      <div className="flex justify-center gap-2 py-3">
        {slides.map((s, k) => <button key={s[1]} aria-label={`Slide ${k + 1}`} onClick={() => setI(k)} className={`w-10 h-1.5 ${k === i ? "bg-primary" : "bg-border"}`} />)}
        <button onClick={() => setPaused(!paused)} className="text-xs ml-2">{paused ? "Play" : "Pause"}</button>
      </div>
      <div className="max-w-container mx-auto px-4 pb-16">
        <h2 className={h2}>Explore by style</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {styles.map(([name, k]) => (
            <Link key={name} to={`/product/${items[k].productName.toLowerCase().split(" ").join("")}`} className="text-center group">
              <span className="block w-full aspect-[4/5] overflow-hidden rounded-xl border border-[#e8e3da] bg-[#f7f5ef] p-3 sm:p-4">
                <img src={items[k].img} alt={`${name} rug`} loading="lazy" className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500" />
              </span>
              <span className="block mt-2 uppercase text-sm tracking-wider">{name}</span>
            </Link>
          ))}
        </div>
        <h2 className={h2}>Shop by room</h2>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          {rooms.map(([name, pic], k) => (
            <Link key={name} to={`/shop?cat=${encodeURIComponent(name)}`} className={`relative ${k < 2 ? "md:col-span-3" : "md:col-span-2"}`}>
              <img src={pic} alt={`${name} with a rug`} className="w-full aspect-[7/5] object-cover" />
              <span className="absolute left-3 top-3 bg-white px-4 py-2 uppercase text-xs tracking-wider">{name}</span>
            </Link>
          ))}
        </div>
        <h2 className={h2}>New in</h2>
        <div ref={row} className="flex gap-5 overflow-x-auto snap-x pb-3">
          {items.slice(4).map((p) => <div key={p._id} className="w-72 shrink-0 snap-start"><Product {...p} /></div>)}
        </div>
        <div className="flex justify-center gap-3">
          <button onClick={() => move(-1)} aria-label="Previous" className="border border-border px-4 py-2">←</button>
          <button onClick={() => move(1)} aria-label="Next" className="border border-border px-4 py-2">→</button>
        </div>
      </div>
      <section className="bg-primary text-white text-center px-4 py-16">
        <h2 className="font-titleFont text-3xl mb-3">Some rugs cover the floor. Ours tell a story.</h2>
        <p className="max-w-xl mx-auto mb-6">Gaanth means knot, the smallest part of every hand knotted rug.</p>
        <Link to="/about" className="inline-block border border-white px-8 py-3 text-sm uppercase tracking-widest">Our story</Link>
      </section>
      <div className="max-w-container mx-auto px-4 pb-16">
        <h2 className={h2}>The craft behind every rug</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {weaves.map(([w, t]) => (
            <Link key={w} to={`/shop?weave=${encodeURIComponent(w)}`} className="border border-border p-6 text-center">
              <h3 className="font-titleFont text-xl text-primary mb-2">{w}</h3><p className="text-secondary text-sm">{t}</p>
            </Link>
          ))}
        </div>
        <h2 className={h2}>Questions</h2>
        <div className="max-w-2xl mx-auto">
          {faqs.map(([q, a]) => <details key={q} className="border-b border-border py-3"><summary className="cursor-pointer font-bold">{q}</summary><p className="pt-2 text-secondary">{a}</p></details>)}
        </div>
      </div>
    </div>
  );
};
export default Home;
