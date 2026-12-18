

import { NavLink } from "react-router-dom";
export default function Header() {
 return <header className="site-header">
 <div className="nav-wrap">
 <NavLink className="brand" to="/">WanderWay</NavLink>
 <nav className="main-nav">
 <NavLink to="/">Home</NavLink>
 <NavLink to="/destinations">Destinations</NavLink>
 <NavLink to="/packages">Packages</NavLink>
 <NavLink to="/favorites">Favorites</NavLink>
 <NavLink to="/inquiry">Inquiry</NavLink>
 </nav>
 </div>
 </header>;
}



/*
import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="site-header">
      <NavLink to="/">Smart Travel</NavLink>
      <nav aria-label="Main navigation">
        <NavLink to="/destinations">Destinations</NavLink>
        <NavLink to="/packages">Packages</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}

*/