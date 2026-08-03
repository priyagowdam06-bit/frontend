import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  CircularProgress,
  Alert,
} from "@mui/material";

import LiveMap from "../../components/Maps/LiveMap";
import { getLatestLocation } from "../../services/gpsService";

export default function GPS() {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  // SAME DEVICE ID USED IN DASHBOARD
  const deviceId = "SHOE-1784356643105";

  const loadLocation = async () => {
    try {
      const response = await getLatestLocation(deviceId);

      if (response.success && response.location) {
        setLocation(response.location);
      } else {
        setLocation(null);
      }
    } catch (error) {
      console.error("GPS Error:", error);
      setLocation(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLocation();

    const interval = setInterval(loadLocation, 5000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <Container sx={{ mt: 5, textAlign: "center" }}>
        <CircularProgress />
      </Container>
    );
  }

  if (!location) {
    return (
      <Container sx={{ mt: 5 }}>
        <Alert severity="warning">
          No GPS location available.
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 3 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Live GPS Tracking
      </Typography>

      <LiveMap
        latitude={location.latitude}
        longitude={location.longitude}
        height="500px"
      />

      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography>
                <strong>Latitude:</strong> {location.latitude}
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <Typography>
                <strong>Longitude:</strong> {location.longitude}
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <Typography>
                <strong>Speed:</strong> {location.speed ?? 0} km/h
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <Typography>
                <strong>Accuracy:</strong> {location.accuracy ?? 0} m
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Typography>
                <strong>Last Updated:</strong>{" "}
                {new Date(location.updatedAt).toLocaleString()}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
}