import { Route, Routes } from "react-router-dom";
import "./App.css";
import HomePage from "@/pages/index";
import AboutPage from "@/pages/About";
import ProductsPage from "@/pages/Products";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </>
  );
}

export default App;
