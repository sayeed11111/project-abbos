import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Abbos from "./pages/Abbos.jsx";
import Baxti from "./pages/Baxti.jsx";
import Oqil from "./pages/Oqil.jsx";
import Xoji from "./pages/Xoji.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="abbos" element={<Abbos />} />
        <Route path="baxti" element={<Baxti />} />
        <Route path="oqil/*" element={<Oqil />} />
        <Route path="xoji" element={<Xoji />} />
      </Route>
    </Routes>
  );
}
