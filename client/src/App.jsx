import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home.jsx";
import RootLayout from "./Layout/RootLayout.jsx";
import Services from "./Pages/Services.jsx";
import Gemstone from "./Pages/Gemstone.jsx";
import Astrologers from "./Pages/Astrologers.jsx";
import BlogArticles from "./Pages/BlogArticles.jsx";
import AboutUs from "./Pages/AboutUs.jsx";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services/>} />
          <Route path="/gemstones" element={<Gemstone/>} />
          <Route path="/astrologers" element={<Astrologers/>} />
          <Route path="/blog" element={<BlogArticles/>} />
          <Route path="/about" element={<AboutUs/>} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
