import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Shop from "./pages/shop";
import Home from "./pages/home";
import Layout from "./components/Layout";
import Favorites from "./pages/Favorites";
import Checkout from "./pages/Checkout";
import AboutUs from "./pages/AboutUs";
import Cart from "./pages/Cart";
import OrderConfirmation from "./pages/OrderConfirmation";


function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order-confirmation/:orderId?" element={<OrderConfirmation />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
