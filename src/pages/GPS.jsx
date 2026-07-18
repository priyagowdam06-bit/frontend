import { useEffect, useState } from "react";
import { Box, Typography, Card, CardContent } from "@mui/material";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import L from "leaflet";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import { getLiveLocation } from "../services/gpsService";

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function GPS() {
  const [location, setLocation] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const deviceId = "SHOE-1784356643105";

  const fetchLocation = async () => {
    try {
      const response = await getLiveLocation(deviceId);

      console.log("GPS Response:", response);

      if (response.success && response.location) {
        setLocation(response.location);
        setErrorMessage("");
      } else {
        setErrorMessage("No GPS location found.");
      }
    } catch (error) {
      console.error("GPS Error:", error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Response:", error.response.data);

        setErrorMessage(
          error.response.data.message || "Unable to fetch GPS location."
        );
      } else {
        setErrorMessage("Unable to connect to the backend.");
      }
    }
  };

  useEffect(() => {
    fetchLocation();

    const interval = setInterval(fetchLocation, 5000);

    return () => clearInterval(interval);
  }, []);

  if (errorMessage) {
    return (
      <Box p={4}>
        <Typography variant="h5" color="error">
          {errorMessage}
        </Typography>
      </Box>
    );
  }

  if (!location) {
    return (
      <Box p={4}>
        <Typography variant="h5">
          Loading GPS...
        </Typography>
      </Box>
    );
  }

  return (
    <Box p={4}>
      <Typography variant="h4" mb={3}>
        Live GPS Tracking
      </Typography>

      <Card elevation={4}>
        <CardContent>
          <Typography>
            Latitude : {location.latitude}
          </Typography>

          <Typography>
            Longitude : {location.longitude}
          </Typography>

          <Typography>
            Speed : {location.speed || 0} km/h
          </Typography>

          <Typography>
            Accuracy : {location.accuracy || 0} m
          </Typography>

          <MapContainer
            center={[location.latitude, location.longitude]}
            zoom={16}
            style={{ height: "500px", width: "100%", marginTop: "20px" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />

            <Marker position={[location.latitude, location.longitude]}>
              <Popup>Smart Shoe Current Location</Popup>
            </Marker>
          </MapContainer>
        </CardContent>
      </Card>
    </Box>
  );
}

export default GPS;