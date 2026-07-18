import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import GPS from "./pages/GPS";
import Alerts from "./pages/Alerts/Alerts";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/gps" element={<GPS />} />
      <Route path="/alerts" element={<Alerts />} />
    </Routes>
  );
}

export default App;