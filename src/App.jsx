import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";

import Dashboard from "./pages/Dashboard";
import Signup from "./pages/Signup";
import Customers from "./pages/Customers";
import CustomerDetails from "./pages/CustomerDetails";
import Settings from "./pages/Settings";
import UpdateCustomer from "./pages/UpdateCustomer";
import DeleteCustomer from "./pages/DeleteCustomer";
import ViewCustomer from "./pages/ViewCustomer";
import AddCustomer from "./pages/Addcustomer";

import DashboardLayout from "./components/DashboardLayout";

export default function App() {
  return (
    <Routes>

      {/* Public route */}
      <Route path="/" element={<Login />} />

      {/* Protected dashboard routes */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="signup" element={<Signup />} />
        <Route path="customers" element={<Customers />} />
        <Route path="customers/:id" element={<CustomerDetails />} />
        <Route path="updatecustomer/:id" element={<UpdateCustomer />} />
        <Route path="deletecustomer/:id" element={<DeleteCustomer />} />
        <Route path="viewcustomer/:id" element={<ViewCustomer />} />
        <Route path="settings" element={<Settings />} />
        <Route path="addcustomer" element={<AddCustomer />} />
      </Route>

    </Routes>
  );
}
