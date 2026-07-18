import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Grid,
  Card,
  CardContent,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import WarningIcon from "@mui/icons-material/Warning";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import LogoutIcon from "@mui/icons-material/Logout";

import { getDeviceStatus } from "../../services/deviceService";

function Dashboard() {
  const navigate = useNavigate();

  const [deviceStatus, setDeviceStatus] = useState({
    status: "Loading...",
    batteryLevel: 0,
    lastSeen: "",
  });

  const deviceId = "SHOE-1784356643105";

  const fetchDeviceStatus = async () => {
    try {
      const response = await getDeviceStatus(deviceId);
      setDeviceStatus(response.data);
    } catch (error) {
      console.error("Failed to fetch device status:", error);
    }
  };

  useEffect(() => {
    fetchDeviceStatus();

    const interval = setInterval(fetchDeviceStatus, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Box sx={{ display: "flex", height: "100vh", bgcolor: "#f5f7fb" }}>
      {/* Sidebar */}
      <Box
        sx={{
          width: 250,
          bgcolor: "#1976d2",
          color: "white",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography
          variant="h5"
          sx={{
            p: 3,
            fontWeight: "bold",
            textAlign: "center",
          }}
        >
          Smart Shoe
        </Typography>

        <List>
          {/* Dashboard */}
          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/dashboard")}>
              <ListItemIcon sx={{ color: "white" }}>
                <DashboardIcon />
              </ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItemButton>
          </ListItem>

          {/* GPS */}
          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/gps")}>
              <ListItemIcon sx={{ color: "white" }}>
                <LocationOnIcon />
              </ListItemIcon>
              <ListItemText primary="GPS" />
            </ListItemButton>
          </ListItem>

          {/* Alerts */}
          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/alerts")}>
              <ListItemIcon sx={{ color: "white" }}>
                <WarningIcon />
              </ListItemIcon>
              <ListItemText primary="Alerts" />
            </ListItemButton>
          </ListItem>

          {/* Camera */}
          <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon sx={{ color: "white" }}>
                <CameraAltIcon />
              </ListItemIcon>
              <ListItemText primary="Camera" />
            </ListItemButton>
          </ListItem>

          {/* Logout */}
          <ListItem disablePadding>
            <ListItemButton
              onClick={() => {
                localStorage.removeItem("token");
                navigate("/");
              }}
            >
              <ListItemIcon sx={{ color: "white" }}>
                <LogoutIcon />
              </ListItemIcon>
              <ListItemText primary="Logout" />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>

      {/* Main Content */}
      <Box sx={{ flex: 1 }}>
        {/* Header */}
        <Box
          sx={{
            height: 70,
            bgcolor: "white",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: 4,
            boxShadow: 1,
          }}
        >
          <Typography variant="h5" fontWeight="bold">
            Smart Shoe Dashboard
          </Typography>

          <Typography fontWeight="bold">
            Welcome, Parent
          </Typography>
        </Box>

        {/* Dashboard */}
        <Box sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom>
            Dashboard Overview
          </Typography>

          <Grid container spacing={3} sx={{ mt: 1 }}>
            {/* Device Status */}
            <Grid item xs={12} md={6} lg={3}>
              <Card elevation={4}>
                <CardContent>
                  <Typography variant="h6">
                    🟢 Device Status
                  </Typography>

                  <Typography
                    variant="h4"
                    color={
                      deviceStatus.status === "Online"
                        ? "success.main"
                        : "error.main"
                    }
                    sx={{ mt: 2 }}
                  >
                    {deviceStatus.status}
                  </Typography>

                  <Typography variant="body2" sx={{ mt: 1 }}>
                    Last Seen
                  </Typography>

                  <Typography variant="body2">
                    {deviceStatus.lastSeen || "N/A"}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* Battery */}
            <Grid item xs={12} md={6} lg={3}>
              <Card elevation={4}>
                <CardContent>
                  <Typography variant="h6">
                    🔋 Battery
                  </Typography>

                  <Typography
                    variant="h4"
                    color="primary"
                    sx={{ mt: 2 }}
                  >
                    {deviceStatus.batteryLevel ?? 0}%
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* GPS */}
            <Grid item xs={12} md={6} lg={3}>
              <Card elevation={4}>
                <CardContent>
                  <Typography variant="h6">
                    📍 GPS
                  </Typography>

                  <Typography
                    variant="h4"
                    color="secondary"
                    sx={{ mt: 2 }}
                  >
                    Active
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* Fall Status */}
            <Grid item xs={12} md={6} lg={3}>
              <Card elevation={4}>
                <CardContent>
                  <Typography variant="h6">
                    🚨 Fall Status
                  </Typography>

                  <Typography
                    variant="h4"
                    color="success.main"
                    sx={{ mt: 2 }}
                  >
                    Safe
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}

export default Dashboard;