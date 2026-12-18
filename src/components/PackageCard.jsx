
import { useState } from 'react';
export default function PackageCard({ item })
 { const [open, setOpen] = useState(false); 
    return <article className='package-card'><h3>{item.name}</h3>
    <p>{item.duration} • {item.destination}</p>
    <b>■{item.price.toLocaleString('en-IN')}</b><p>{item.highlights.join(', ')}</p>
    <button onClick={() => setOpen(v => !v)}>{open ? 'Hide details' : 'View details'}</button>
    {open && <p>{item.description}</p>}
    </article> }