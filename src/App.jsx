import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Abbos from "./members/Abbos/Abbos.jsx";
import Baxti from "./members/Baxti/Baxti.jsx";
import Oqil from "./members/Oqil/Oqil.jsx";
import Xoji from "./members/Xoji/Xoji.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="abbos" element={<Abbos />} />
        <Route path="baxti" element={<Baxti />} />
        <Route path="oqil" element={<Oqil />} />
        <Route path="xoji" element={<Xoji />} />
      </Route>
    </Routes>
  );
}
