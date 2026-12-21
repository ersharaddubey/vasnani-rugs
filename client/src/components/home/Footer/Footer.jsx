import { Link } from "react-router-dom";

const cols = [
  ["Shop", [["All rugs", "/shop"], ["Offers", "/offer"], ["Cart", "/cart"]]],
  ["About us", [["Our story", "/about"], ["Journal", "/journal"]]],
  ["Help", [["Contact", "/contact"], ["Custom rugs", "/contact"]]],
];
const Footer = () => (
  <footer className="bg-gray-100 border-t border-border">
    <div className="max-w-container mx-auto px-4 py-12 grid gap-8 sm:grid-cols-4 text-sm">
      <p className="font-titleFont text-xl uppercase tracking-widest text-primary">Gaanth Rugs</p>
      {cols.map(([h, list]) => (
        <div key={h} className="space-y-2">
          <h3 className="uppercase tracking-wider font-bold">{h}</h3>
          {list.map(([t, to]) => <Link key={t} to={to} className="block text-secondary hover:text-accent">{t}</Link>)}
        </div>
      ))}
    </div>
  </footer>
);
export default Footer;
