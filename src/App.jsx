import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Shop from "./pages/Shop";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/shop" element={<Shop />} />
      </Routes>
    </div>
  );
}

export default App;