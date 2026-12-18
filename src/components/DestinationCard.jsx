import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function DestinationCard({ destination }) {
  const { ids, toggle } = useFavorites();

  if (!destination) return null;

  const { name, image, location, country, description, estimatedPrice } = destination;
  const placeLabel = location || country || "";
  const saved = ids.includes(String(destination.id));

  const formattedPrice =
    typeof estimatedPrice === "number"
      ? `\u20B9${estimatedPrice.toLocaleString("en-IN")}`
      : estimatedPrice
        ? `\u20B9${Number(estimatedPrice).toLocaleString("en-IN")}`
        : "Price on request";

  return (
    <article className="destination-card">
      <img src={image} alt={name} />
      <div className="card-content">
        <h3>{name}</h3>
        <p>{placeLabel}</p>
        <p>{description}</p>
        <strong>Estimated price: {formattedPrice}</strong>
        <Link to={`/destinations/${destination.id}`}>View Details</Link>
        <button type="button" onClick={() => toggle(destination.id)}>
          {saved ? "Remove from Favorites" : "Add to Favorites"}
        </button>
      </div>
    </article>
  );
}