import { Link } from "react-router-dom";

const menus = [
  ["Rooms", "cat", ["Living room", "Dining room", "Bedroom", "Kids room", "Hallway"]],
  ["Weaves", "weave", ["Hand knotted", "Hand tufted", "Hand loom", "Flat weave"]],
  ["Colours", "color", ["Blue", "Red", "Yellow", "Pink", "Green", "Brown", "Grey"]],
];
const links = [["About", "/about"], ["Journal", "/journal"], ["Offers", "/offer"], ["Custom", "/contact"]];

const Header = () => (
  <header className="bg-background border-b border-border relative z-50">
    <p className="bg-primary text-white text-center text-xs py-1.5 px-4">Free shipping on orders from ₹25,000 (demo store)</p>
    <Link to="/" className="block text-center font-titleFont text-3xl tracking-[0.25em] uppercase text-primary py-4">Gaanth Rugs</Link>
    <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2 pb-3 text-sm uppercase tracking-wider">
      {menus.map(([label, key, items]) => (
        <div key={label} className="group relative">
          <button type="button" className="uppercase tracking-wider cursor-pointer">{label}</button>
          <ul className="hidden group-hover:block group-focus-within:block absolute left-1/2 -translate-x-1/2 top-full bg-white border border-border shadow-lg py-3 min-w-48 normal-case tracking-normal">
            {items.map((i) => (
              <li key={i}><Link to={`/shop?${key}=${encodeURIComponent(i)}`} className="block px-5 py-1.5 hover:text-accent">{i}</Link></li>
            ))}
          </ul>
        </div>
      ))}
      <Link to="/shop">All rugs</Link>
      {links.map(([t, to]) => <Link key={t} to={to}>{t}</Link>)}
    </nav>
  </header>
);
export default Header;
