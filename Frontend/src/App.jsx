import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home"; // this is Word to PDF
//import ImageToPdf from "./components/ImageToPdf"; // import your new image component
import Footer from "./components/Footer";
import FooterImage from "./image_components/FooterImage";
import NavbarImage from "./image_components/NavbarImage";
import HomeImage from "./image_components/HomeImage";
import './index.css';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/word-to-pdf" />} />
        <Route path="/word-to-pdf" element={<Home />} />
        <Route path="/image-to-pdf" element={<HomeImage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
