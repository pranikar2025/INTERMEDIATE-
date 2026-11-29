import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Auth/Home"
import BrokerLogin from "./pages/Auth/BrokerLogin";
import BrokerRegister from "./pages/Auth/BrokerRegister";
import BrokerDashboard from "./pages/Broker/Dashboard";
import Availability from "./pages/Broker/Availability";
import Bookings from "./pages/Broker/Bookings";
import UserDetails from "./pages/Broker/UserDetails";
import Settings from "./pages/Broker/Settings";
import CustomerLogin from "./pages/Auth/CustomerLogin";
import CustomerRegister from "./pages/Auth/CustomerRegister";
import CustomerDashboard from "./pages/Customer/Dashboard";
import MyBookings from "./pages/Customer/MyBookings";
import TruckOwnerLogin from "./pages/Auth/TruckOwnerLogin";
import TruckOwnerRegister from "./pages/Auth/TruckOwnerRegister";
import TruckOwnerDashboard from "./pages/TruckOwner/Dashboard";
import MyTrucks from "./pages/TruckOwner/MyTrucks";
import Balance from "./pages/Transaction/Balance";
import Profit from "./pages/Transaction/Profit";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/broker-login" element={<BrokerLogin />} />
        <Route path="/broker-register" element={<BrokerRegister />} />
        <Route path="/broker-dashboard" element={<BrokerDashboard />} />
        <Route path="/availability" element={<Availability />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/user-details" element={<UserDetails />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/customer-login" element={<CustomerLogin />} />
        <Route path="/customer-register" element={<CustomerRegister />} />
        <Route path="/customer-dashboard" element={<CustomerDashboard />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/truckowner-login" element={<TruckOwnerLogin />} />
        <Route path="/truckowner-register" element={<TruckOwnerRegister />} />
        <Route path="/truckowner-dashboard" element={<TruckOwnerDashboard />} />
        <Route path="/my-trucks" element={<MyTrucks />} />
        <Route path="/balance" element={<Balance />} />
        <Route path="/profit" element={<Profit />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;


