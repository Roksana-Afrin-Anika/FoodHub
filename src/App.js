import { Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./Components/Navbar.js";
import Home from "./pages/Home";
import MealDetail from "./pages/MealDetail";
import Cart from "./pages/Cart";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/meal/:id" element={<MealDetail />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;
