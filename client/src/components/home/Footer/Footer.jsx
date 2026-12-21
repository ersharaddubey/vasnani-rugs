import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-primary text-white py-10 px-4 text-center space-y-3">
    <p className="font-titleFont text-2xl">Gaanth Rugs</p>
    <p className="text-sm">Handmade rugs from India.</p>
    <p className="flex justify-center gap-6 text-sm"><Link to="/shop">Shop</Link><Link to="/offer">Offers</Link><Link to="/contact">Contact</Link></p>
  </footer>
);
export default Footer;
