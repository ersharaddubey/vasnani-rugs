import { Link, NavLink } from "react-router-dom";
import { navBarList } from "../../../constants";

const Header = () => (
  <header className="bg-background border-b border-border sticky top-0 z-50 h-20">
    <div className="max-w-container mx-auto px-4 h-full flex items-center justify-between gap-4">
      <Link to="/" className="font-titleFont text-2xl text-primary whitespace-nowrap">Gaanth Rugs</Link>
      <nav className="flex gap-3 sm:gap-6 text-sm overflow-x-auto">
        {navBarList.map(({ _id, title, link }) => (
          <NavLink key={_id} to={link} className={({ isActive }) => (isActive ? "text-accent border-b-2 border-accent" : "text-primary")}>{title}</NavLink>
        ))}
      </nav>
    </div>
  </header>
);
export default Header;
