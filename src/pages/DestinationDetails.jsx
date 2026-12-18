import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import data from "../data/destinations";

export default function DestinationDetails(){const {id}=useParams();const d=data.find(x=>String(x.id)===id);
if(!d)return <main><h1>Destination not found</h1><Link to='/destinations'>Back to destinations</Link></main>;
return <main><h1>{d.name}</h1><p>{d.description}</p><h2>Attractions</h2><ul>{d.attractions.map(a=><li key={a}>{a}</li>)}</ul><p>Best time: {d.bestTime}</p><p>Estimated budget: ■{d.budget.toLocaleString('en-IN')}</p><p>Travel information: {d.travelInfo}</p>
</main>}