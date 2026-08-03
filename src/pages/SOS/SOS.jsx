import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Alert,
} from "@mui/material";

import { sendSOS } from "../../services/sosService";

const SOS = () => {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSOS = async () => {
    try {
      setMessage("");
      setError("");

      const data = {
        deviceId: "ESP32_001",
        latitude: 12.9716,
        longitude: 77.5946,
      };

      const response = await sendSOS(data);

      setMessage(response.message || "SOS sent successfully!");
    } catch (err) {
      console.error(err);
      setError("Failed to send SOS.");
    }
  };

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Emergency SOS
      </Typography>

      <Card>
        <CardContent>
          <Typography variant="body1" mb={2}>
            Press the button below to send an emergency alert.
          </Typography>

          <Button
            variant="contained"
            color="error"
            size="large"
            onClick={handleSOS}
          >
            SEND SOS
          </Button>

          {message && (
            <Alert severity="success" sx={{ mt: 2 }}>
              {message}
            </Alert>
          )}

          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default SOS;