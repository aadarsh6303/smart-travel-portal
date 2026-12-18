
import { Link } from "react-router-dom";
import destinations from "../data/destinations";
import packages from "../data/packages";
import DestinationCard from "../components/DestinationCard";
import PackageCard from "../components/PackageCard";

const categories = ["Mountains", "Beaches", "Heritage", "Nature"];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <p>DISCOVER • EXPLORE • EXPERIENCE</p>
        <h1>Find your next unforgettable journey</h1>
        <p>Explore destinations and thoughtfully planned trips.</p>
        <Link to="/destinations">Explore destinations</Link>
      </section>

      <section className="stats">
        <article>
          <b>{destinations.length}</b>
          <span>Total destinations</span>
        </article>
        <article>
          <b>{packages.length}</b>
          <span>Available packages</span>
        </article>
      </section>

      <section className="page-container">
        <h2>Explore by category</h2>
        <div className="category-grid">
          {categories.map((c) => (
            <Link key={c} to="/destinations">
              {c}
            </Link>
          ))}
        </div>
      </section>

      <section className="page-container">
        <h2>Featured destinations</h2>
        <div className="destination-grid">
          {destinations.slice(0, 3).map((d) => (
            <DestinationCard key={d.id} destination={d} />
          ))}
        </div>
        <Link to="/destinations">View all destinations</Link>
      </section>

      <section className="page-container">
        <h2>Popular packages</h2>
        <div className="package-grid">
          {packages.slice(0, 3).map((p) => (
            <PackageCard key={p.id} item={p} />
          ))}
        </div>
        <Link to="/packages">View all packages</Link>
      </section>

      <section className="promo">
        <h2>Your next story starts here</h2>
        <Link to="/contact">Plan your trip</Link>
      </section>
    </main>
  );
}
