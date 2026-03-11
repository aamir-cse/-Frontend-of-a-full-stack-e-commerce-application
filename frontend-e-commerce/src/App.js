import logo from "./logo.svg";
import "./App.css";
import Navigation from "./customer/components/Navigation/Navigation";
import Homepage from "./customer/pages/Homepages/Homepage";
import Footer from "./customer/components/Footer/Footer";
import Product from "./customer/components/Products/Product";
import ProductDetails from "./customer/components/ProductDetails/ProductDetails";
import Cart from "./customer/components/Cart/Cart";
import Checkout from "./customer/components/Checkout/Checkout";
import Order from "./customer/components/Order/Order";
import OrderDetails from "./customer/components/Order/OrderDetails";
import CustomerRouters from "./Routers/CustomerRouters";
import { Routes , Route } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/*" element={<CustomerRouters />}></Route>
      </Routes>

     
    </div>
  );
}

export default App;
