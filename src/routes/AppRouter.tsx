import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login/Login";
import Dashboard from "../pages/Dashboard/Dashboard";
import Applicants from "../pages/Applicants/Applicants";
import ApplicantDetails from "../pages/Applicants/ApplicantDetails";
export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/applicants" element={<Applicants />} />
      <Route
  path="/applicants/:id"
  element={<ApplicantDetails />}
/>
    </Routes>
  );
}