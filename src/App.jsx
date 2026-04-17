import { useState, useEffect, useMemo } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Main from "./components/Main";
import Nutrition from "./components/Nutrition";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/nutrition" element={<Nutrition />} />
      </Routes>
    </Router>
  );
}

export default App;
