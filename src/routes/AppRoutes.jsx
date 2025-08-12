import { Routes, Route } from "react-router-dom";
// import Home from "../pages/Home";
import Signup from "../pages/Signup";
// import Login from "../pages/Login";
// import Cart from "../pages/Cart";
// import Wishlist from "../pages/Wishlist";
// import ProductDetails from "../pages/ProductDetails";
// import NotFound from "../pages/NotFound";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/signup" element={<Signup />} />
    {/* <Route path="/login" element={<Login />} /> */}
    {/* <Route path="/cart" element={<Cart />} /> */}
    {/* <Route path="/wishlist" element={<Wishlist />} /> */}
    {/* <Route path="/product/:id" element={<ProductDetails />} /> */}
    {/* <Route path="*" element={<NotFound />} /> */}
  </Routes>
);

export default AppRoutes;
