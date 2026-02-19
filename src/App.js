import React from "react";
import Navbar from "./components/Navbar/Navbar";
import BannerCarousel from "./components/BannerCarousel/BannerCarousel";
import Categories from "./components/Categories/Categories";
import Products from "./components/Products/Products";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <BannerCarousel />
      <Categories />
      <Products />
      <Footer />
    </>
  );
}

export default App;
