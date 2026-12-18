import { Routes, Route } from "react-router-dom";
import Destinations from "./pages/Destinations";
import Packages from "./pages/Packages";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Inquiry from "./pages/Inquiry";
import Favorites from "./pages/Favorites";
import DestinationDetails from "./pages/DestinationDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
function Placeholder({ title }) {
 return <main className="page-container">
 <h1>{title}</h1>
 <p>This page will be developed in the next project step.</p>
 </main>;
}
export default function App() {
 return<>
 <Header />
 <Routes>
 <Route path="/" element={<Home />} />
 <Route path="/favorites" element={<Favorites />} />
 <Route path="/inquiry" element={<Inquiry />} />
 <Route path="*" element={<Placeholder title="Page Not Found" />} />
 
<Route path="/destinations/:id" element={<DestinationDetails />} />
<Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
<Route path="*" element={<NotFound />} />
<Route path="/destinations" element={<Destinations />} />
 <Route path="/packages" element= {<Packages/>} />
 </Routes>
 <Footer />
 </>
 ;
 
}
