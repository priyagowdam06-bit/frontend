import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout/Layout";

import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import GPS from "./pages/GPS/GPS";
import Alerts from "./pages/Alerts/Alerts";
import SOS from "./pages/SOS/SOS";
import Profile from "./pages/Profile/Profile";
import AIAnalysis from "./pages/AIAnalysis";

// Temporary Placeholder Pages
function Camera() {
  return <h2>Camera Page (Coming Soon)</h2>;
}

function Analytics() {
  return <h2>Analytics Page (Coming Soon)</h2>;
}

function Device() {
  return <h2>Device Page (Coming Soon)</h2>;
}

function Settings() {
  return <h2>Settings Page (Coming Soon)</h2>;
}

function App() {
  return (
    <Routes>
      {/* Login */}
      <Route path="/" element={<Login />} />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={
          <Layout>
            <Dashboard />
          </Layout>
        }
      />

      {/* Child Profile */}
      <Route
        path="/profile"
        element={
          <Layout>
            <Profile />
          </Layout>
        }
      />

      {/* Live GPS */}
      <Route
        path="/gps"
        element={
          <Layout>
            <GPS />
          </Layout>
        }
      />

      {/* Alerts */}
      <Route
        path="/alerts"
        element={
          <Layout>
            <Alerts />
          </Layout>
        }
      />

      {/* SOS */}
      <Route
        path="/sos"
        element={
          <Layout>
            <SOS />
          </Layout>
        }
      />

      {/* Camera */}
      <Route
        path="/camera"
        element={
          <Layout>
            <Camera />
          </Layout>
        }
      />

      {/* AI Analysis */}
      <Route
        path="/ai"
        element={
          <Layout>
            <AIAnalysis />
          </Layout>
        }
      />

      {/* Analytics */}
      <Route
        path="/analytics"
        element={
          <Layout>
            <Analytics />
          </Layout>
        }
      />

      {/* Device */}
      <Route
        path="/device"
        element={
          <Layout>
            <Device />
          </Layout>
        }
      />

      {/* Settings */}
      <Route
        path="/settings"
        element={
          <Layout>
            <Settings />
          </Layout>
        }
      />
    </Routes>
  );
}

export default App;