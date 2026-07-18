import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
} from "@mui/material";

import WarningAmberIcon from "@mui/icons-material/WarningAmber";

import { getFallHistory } from "../../services/fallService";
import socket from "../../socket/socket";

function Alerts() {
  const [falls, setFalls] = useState([]);

  const deviceId = "SHOE-1784356643105";

  const fetchFallHistory = async () => {
    try {
      const response = await getFallHistory(deviceId);

      if (response.success) {
        setFalls(response.data);
      }
    } catch (error) {
      console.error("Fall History Error:", error);
    }
  };

  useEffect(() => {
    // Load existing history
    fetchFallHistory();

    // Listen for real-time fall events
    socket.on("fall:detected", (newFall) => {
      console.log("🚨 New Fall Detected:", newFall);

      setFalls((prevFalls) => [
        {
          _id: newFall.id,
          deviceId: newFall.deviceId,
          latitude: newFall.latitude,
          longitude: newFall.longitude,
          severity: newFall.severity,
          createdAt: newFall.timestamp,
        },
        ...prevFalls,
      ]);
    });

    return () => {
      socket.off("fall:detected");
    };
  }, []);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" mb={3}>
        🚨 Fall Detection Alerts
      </Typography>

      {falls.length === 0 ? (
        <Typography>No Fall Events Found</Typography>
      ) : (
        <Grid container spacing={3}>
          {falls.map((fall) => (
            <Grid item xs={12} md={6} lg={4} key={fall._id}>
              <Card elevation={5}>
                <CardContent>
                  <WarningAmberIcon
                    color="error"
                    sx={{ fontSize: 40 }}
                  />

                  <Typography variant="h6" mt={2}>
                    Device ID
                  </Typography>

                  <Typography>
                    {fall.deviceId}
                  </Typography>

                  <Typography mt={2}>
                    Latitude : {fall.latitude}
                  </Typography>

                  <Typography>
                    Longitude : {fall.longitude}
                  </Typography>

                  <Typography mt={2}>
                    Severity
                  </Typography>

                  <Chip
                    label={fall.severity}
                    color={
                      fall.severity === "HIGH"
                        ? "error"
                        : fall.severity === "MEDIUM"
                        ? "warning"
                        : "success"
                    }
                  />

                  <Typography mt={2}>
                    Time
                  </Typography>

                  <Typography>
                    {new Date(fall.createdAt).toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}

export default Alerts;