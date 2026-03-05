import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./app/Layout";

import Home from "./pages/Home";
import Departments from "./pages/Departments";
import Services from "./pages/Services";
import Work from "./pages/Work";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/services" element={<Services />} />
        <Route path="/work" element={<Work />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}