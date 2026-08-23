import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SpeedInsights } from "@vercel/speed-insights/react";

import Home from "./pages/Home";
import About from "./pages/About";
import Ministries from "./pages/Ministries";
import Services from "./pages/Services";
import Events from "./pages/Events";
import Navbar from "./components/Navbar";
import Sermons from "./pages/Sermons";
import Contact from "./pages/Contact";
import Prayer from "./pages/Prayer";
function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/ministries" element={<Ministries />} />

        <Route path="/services" element={<Services />} />

        <Route path="/events" element={<Events />} />

         <Route path="/sermons" element={<Sermons />} />

         <Route path="/contact" element={<Contact />} />

         <Route path="/prayer" element={<Prayer />} />

         
      </Routes>

      <SpeedInsights />

    </BrowserRouter>
  );
}

export default App;