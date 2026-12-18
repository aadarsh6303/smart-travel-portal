import { Link } from "react-router-dom";


import destinations from "../data/destinations";
import { useFavorites } from "../context/FavoritesContext";
import DestinationCard from "../components/DestinationCard";

export default function Favorites() {
  const { ids = [] } = useFavorites();
  const saved = destinations.filter((d) => ids.includes(String(d.id)));

  return (
    <main className="page-container">
      <h1>My Favorites</h1>
      {saved.length === 0 ? (
        <p>You have not saved any destinations yet.</p>
      ) : (
        <div className="destination-grid">
          {saved.map((d) => (
            <DestinationCard key={d.id} destination={d} />
          ))}
        </div>
      )}
    </main>
  );
}