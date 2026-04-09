import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/pages/Home";
import Collections from "./components/pages/Collections";
import Mens from "./components/pages/Mens";
import Womens from "./components/pages/Womens";
import Kids from "./components/pages/Kids";
import FEATURED from "./components/pages/Featured";
import Footer from "./components/Footer";
import SearchBar from "./components/pages/SearchBar"
import Login from "./components/pages/Login";
import SingleProduct from "./components/pages/SingleProduct";


export default function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/featured" element={<FEATURED />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/mens" element={<Mens />} />
        <Route path="/womens" element={<Womens />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/login" element={<Login />} />
        <Route path="/search" element={<SearchBar />} />
        <Route path="/product/:id" element={<SingleProduct />} />

      </Routes>

      <Footer />
    </div>
  );
}