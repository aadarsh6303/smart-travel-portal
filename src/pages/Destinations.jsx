import { useMemo, useState } from "react";
import destinations from "../data/destinations";
import DestinationList from "../components/DestinationList";
import data from "../data/destinations";
import DestinationCard from "../components/DestinationCard";
import DataView from "../components/DataView";
export default function Destinations() {

    const loadDestinations = () => Promise.resolve(destinations);

const [searchTerm, setSearchTerm] = useState("");
 const [category, setCategory] = useState("All");
 const [region, setRegion] = useState("All");
 const [maxBudget, setMaxBudget] = useState("All");
 const filteredDestinations = useMemo(() => {
 const query = searchTerm.trim().toLowerCase();
 return destinations.filter((item) => {
 const matchesSearch = item.name.toLowerCase().includes(query) ||
 item.location.toLowerCase().includes(query);
 const matchesCategory = category === "All" || item.category === category;
 const matchesRegion = region === "All" || item.region === region;
 const matchesBudget = maxBudget === "All" || item.estimatedPrice <= Number(maxBudget);
 return matchesSearch && matchesCategory && matchesRegion && matchesBudget;
 });
 }, [searchTerm, category, region, maxBudget]);
 function resetFilters() {
 setSearchTerm(""); setCategory("All"); setRegion("All"); setMaxBudget("All");
 }
 

 return (
 <main className="page-container">
    <DataView loadData={loadDestinations} />


 <h1>Find Your Destination</h1>{data.map(d=><DestinationCard key={d.id} destination={d} />)}
 <div className="filter-panel">
 <label>Search by name or location
 <input value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="e.g. Goa or Rajasthan" />
 </label> Smart Travel Portal — Learning Solution Page 2
 <label>Category
 <select value={category} onChange={e => setCategory(e.target.value)}>
 <option>All</option><option>Mountains</option><option>Beach</option><option>Heritage</option><option>Nature</option>
 </select>
 </label>
 <label>Region
 <select value={region} onChange={e => setRegion(e.target.value)}>
 <option>All</option><option>North</option><option>South</option><option>East</option><option>West</option>
 </select>
 </label>
 <label>Maximum budget
 <select value={maxBudget} onChange={e => setMaxBudget(e.target.value)}>
 <option value="All">Any budget</option><option value="10000">Up to ■10,000</option>
 <option value="15000">Up to ■15,000</option><option value="20000">Up to ■20,000</option>
 </select>
 </label>
 <button type="button" onClick={resetFilters}>Reset filters</button>
 </div>
 <p>{filteredDestinations.length} destination(s) found</p>
 {filteredDestinations.length > 0 ? (
 <DestinationList destinations={filteredDestinations} />
 ) : (
 <div className="empty-state" role="status">
 <h2>No destinations found</h2>
 <p>Search ya filters change karke dobara try karein.</p>
 <button type="button" onClick={resetFilters}>Clear all filters</button>
 </div>
 )}
 </main>
 );
}

