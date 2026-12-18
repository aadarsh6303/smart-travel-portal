import DestinationCard from "./DestinationCard";
export default function DestinationList({ item=[] }) {
 if (!item.length) return <p>No destinations available.</p>;
 return <div className="destination-grid">
 {item.map(d=><DestinationCard key={d.id} destination={d} />)}
 </div>;
}