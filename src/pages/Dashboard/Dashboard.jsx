import { useEffect, useState } from "react";

import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
} from "@mui/material";

import { getDeviceStatus } from "../../services/deviceService";
import { getLatestLocation } from "../../services/gpsService";

import LiveMap from "../../components/Maps/LiveMap";
import NotificationCard from "../../components/Notifications/NotificationCard";
import AIStatusCard from "../../components/Cards/AIStatusCard";
import SIMStatusCard from "../../components/Cards/SIMStatusCard";
import CameraStatusCard from "../../components/Cards/CameraStatusCard";
import ActivityAnalyticsCard from "../../components/Cards/ActivityAnalyticsCard";
import SOSAlertDialog from "../../components/SOS/SOSAlertDialog";

import socket from "../../socket/socket";

function Dashboard() {
  const [deviceStatus, setDeviceStatus] = useState({
    status: "Loading...",
    batteryLevel: 0,
    lastSeen: "",
  });

  const [location, setLocation] = useState(null);

  const [notifications, setNotifications] = useState([
    {
      title: "✅ Dashboard Started",
      time: "Just now",
    },
  ]);

  // SOS Dialog
  const [sosDialogOpen, setSOSDialogOpen] = useState(false);
  const [sosData, setSOSData] = useState(null);

  const deviceId = "SHOE-1784356643105";

  const fetchDeviceStatus = async () => {
    try {
      const response = await getDeviceStatus(deviceId);

      if (response.success) {
        setDeviceStatus(response.data);
      }
    } catch (error) {
      console.error(error);
    }
  };

 const fetchLocation = async () => {
  try {
    const response = await getLatestLocation(deviceId);

    if (response.success && response.location) {
      setLocation(response.location);
    }
  } catch (error) {
    console.error("GPS Error:", error);
  }
};

  // Initial Data
  useEffect(() => {
    fetchDeviceStatus();
    fetchLocation();

    const interval = setInterval(() => {
      fetchDeviceStatus();
      fetchLocation();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Socket.IO
  useEffect(() => {
    socket.on("connect", () => {
      console.log("🟢 Connected to Socket.IO Server");
    });

    socket.on("device:status", (data) => {
      console.log("📡 Device Status:", data);

      setDeviceStatus((prev) => ({
        ...prev,
        ...data,
      }));
    });

    socket.on("gps:update", (data) => {
      console.log("📍 GPS:", data);

      setLocation({
        latitude: data.latitude,
        longitude: data.longitude,
      });

      setNotifications((prev) => [
        {
          title: "📍 GPS Updated",
          time: new Date().toLocaleTimeString(),
        },
        ...prev,
      ]);
    });

    socket.on("sos:created", (data) => {
      console.log("🚨 SOS Alert:", data);

      setNotifications((prev) => [
        {
          title: `🚨 SOS Alert - ${data.deviceId}`,
          time: new Date(data.timestamp).toLocaleTimeString(),
        },
        ...prev,
      ]);

      setSOSData(data);
      setSOSDialogOpen(true);
    });

    return () => {
      socket.off("connect");
      socket.off("device:status");
      socket.off("gps:update");
      socket.off("sos:created");
    };
  }, []);

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Dashboard
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Welcome to Smart Sensory Assist Shoe Guardian Dashboard
      </Typography>

      {/* Status Cards */}

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} lg={3}>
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

              <Typography sx={{ mt: 2 }}>
                Last Seen
              </Typography>

              <Typography variant="body2">
                {deviceStatus.lastSeen || "N/A"}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} lg={3}>
          <Card elevation={4}>
            <CardContent>
              <Typography variant="h6">
                🔋 Battery
              </Typography>

              <Typography
                variant="h3"
                color="primary"
                sx={{ mt: 2 }}
              >
                {deviceStatus.batteryLevel ?? 0}%
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} lg={3}>
          <Card elevation={4}>
            <CardContent>
              <Typography variant="h6">
                📍 GPS
              </Typography>

              <Typography
                variant="h3"
                color="secondary"
                sx={{ mt: 2 }}
              >
                {location ? "Active" : "Offline"}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} lg={3}>
          <Card elevation={4}>
            <CardContent>
              <Typography variant="h6">
                🚨 Fall Status
              </Typography>

              <Typography
                variant="h3"
                color="success.main"
                sx={{ mt: 2 }}
              >
                Safe
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Map & Notifications */}

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} lg={8}>
          <Card elevation={4}>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                🗺 Live Location
              </Typography>

              {location ? (
                <>
                  <Typography>
                    Latitude: {location.latitude}
                  </Typography>

                  <Typography>
                    Longitude: {location.longitude}
                  </Typography>

                  <Box mt={3}>
                    <LiveMap
                      latitude={location.latitude}
                      longitude={location.longitude}
                      height="400px"
                    />
                  </Box>
                </>
              ) : (
                <Typography>
                  Loading live location...
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <NotificationCard notifications={notifications} />
        </Grid>
      </Grid>

      {/* AI / SIM / Camera */}

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} md={6} lg={4}>
          <AIStatusCard
            status="Active"
            model="CNN + MPU6050"
            confidence="98%"
          />
        </Grid>

        <Grid item xs={12} md={6} lg={4}>
          <SIMStatusCard
            network="Jio 4G"
            signal="-68 dBm"
            internet="Connected"
          />
        </Grid>

        <Grid item xs={12} md={12} lg={4}>
          <CameraStatusCard
            status="Online"
            streamUrl="http://192.168.31.160:81/stream"
          />
        </Grid>
      </Grid>

      {/* Activity */}

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12}>
          <ActivityAnalyticsCard />
        </Grid>
      </Grid>

      {/* SOS Emergency Dialog */}

      <SOSAlertDialog
        open={sosDialogOpen}
        sosData={sosData}
        onClose={() => setSOSDialogOpen(false)}
      />
    </Box>
  );
}

export default Dashboard;