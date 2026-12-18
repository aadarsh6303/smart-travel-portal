import { Link } from "react-router-dom";
export default function Footer() {
 return <footer className="site-footer">
 <div className="footer-inner">
 <div><h2>WanderWay</h2>
 <p>Discover places. Create memories.</p></div>
 <div className="footer-links">
 <Link to="/">Home</Link>
 <Link to="/destinations">Destinations</Link>
 <Link to="/packages">Packages</Link>
 <Link to="/inquiry">Contact / Inquiry</Link>
 </div>
 </div>
 <p className="copyright">
 © {new Date().getFullYear()} WanderWay. Demo travel portal.
 </p>
 </footer>;
}
