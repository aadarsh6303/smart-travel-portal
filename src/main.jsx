import { StrictMode } from 'react';
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import './index.css';
import App from './App.jsx';
import "./styles/global.css";
import Favorites from './pages/Favorites.jsx';
import { FavoritesProvider } from "./context/FavoritesContext";

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter><FavoritesProvider><App /> </FavoritesProvider></BrowserRouter>
  </React.StrictMode>,
)
