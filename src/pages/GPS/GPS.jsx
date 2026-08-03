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

  const deviceId = "SHOE-1784356643105";

  const loadLocation = async () => {
    try {
      console.log("Loading GPS for:", deviceId);

      const response = await getLatestLocation(deviceId);

      console.log("GPS API Response:", response);

      if (response.success && response.location) {
        console.log("Location Found:", response.location);
        setLocation(response.location);
      } else {
        console.log("No Location Found");
        setLocation(null);
      }
    } catch (error) {
      console.error("GPS Error:", error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Response:", error.response.data);
      }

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