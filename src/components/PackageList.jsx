
import PackageCard  from "./PackageCard";
import destinations from "../data/destinations.json";
import packages from "../data/packages.json"; 
 export default function PackageList({ items = [] }) {
  if (!items.length) {
    return <p>No packages available.</p>;
  }

  return (
    <div className="package-grid">
      {items.map((p, idx) => {
        const title = p.name || p.title || "Untitled Package";
        const duration =
          p.durationDays != null
            ? `${p.durationDays} days`
            : p.duration || "";
        const price =
          typeof p.price === "number"
            ? p.price.toLocaleString("en-IN")
            : p.price;

        return (
          <article key={p.id ?? idx}>
            <h3>{title}</h3>
            <p>{duration}</p>
            <b>{"\u20B9"}{price}</b>
          </article>
        );
      })}
    </div>
  );
}