import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import BookingForm from "../pages/BookingForm";
import BookingList from "../pages/BookingList";
import BookingDetails from "../pages/BookingDetails";
import EditBooking from "../pages/EditBooking";
import ForgotPassword from "../pages/ForgotPassword";
import BlockedVehicles from "../pages/BlockedVehicles";
import BlockVehicles from "../pages/BlockVehicles";


const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN */}
        <Route
          path="/"
          element={<Login />}
        />

        {/* REGISTER */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* NEW BOOKING */}
        <Route
          path="/booking/new"
          element={<BookingForm />}
        />

        {/* BOOKING LIST */}
        <Route
          path="/bookings"
          element={<BookingList />}
        />

        {/* BOOKING DETAILS */}
        <Route
          path="/bookings/:id"
          element={<BookingDetails />}
        />

        {/* EDIT BOOKING */}
        <Route
          path="/booking/edit/:id"
          element={<EditBooking />}
        />

        {/* FORGOT PASSWORD */}
        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
  path="/blocked-vehicles"
  element={<BlockedVehicles />}
/>


<Route
  path="/block-vehicle"
  element={<BlockVehicles />}
/>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;