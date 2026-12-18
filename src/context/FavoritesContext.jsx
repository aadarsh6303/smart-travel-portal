// src/context/FavoritesContext.jsx
import {createContext,useContext,useEffect,useState} from 'react';
const C=createContext(null),KEY='smartTravelFavorites';
function read(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return []}}
export function FavoritesProvider({children}){const [ids,setIds]=useState(read);
useEffect(()=>{localStorage.setItem(KEY,JSON.stringify(ids))},[ids]);
function toggle(id){const k=String(id);setIds(old=>old.includes(k)?old.filter(x=>x!==k):[...old,k])}
function remove(id){setIds(old=>old.filter(x=>x!==String(id)))}
return <C.Provider value={{ids,toggle,remove}}>{children}</C.Provider>}
export function useFavorites(){const v=useContext(C);if(!v)throw Error('Wrap app in FavoritesProvider');return v}
