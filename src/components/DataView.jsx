import {useEffect,useState} from 'react';
export default function DataView({loadData}){const [items,setItems]=useState([]);const [loading,setLoading]=useState(true);
useEffect(()=>{let alive=true;loadData().then(v=>{if(alive)setItems(v)}).finally(()=>{if(alive)setLoading(false)});return()=>{alive=false}},[loadData]);
if(loading)return <p>Loading...</p>;if(!items.length)return <p>No records found.</p>;return <p>{items.length} records loaded</p>}