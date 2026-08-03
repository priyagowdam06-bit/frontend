import {
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  Box,
} from "@mui/material";

import VideocamIcon from "@mui/icons-material/Videocam";

export default function CameraStatusCard({
  status = "Online",
  streamUrl = "",
}) {
  const handleOpenStream = () => {
    if (streamUrl) {
      window.open(streamUrl, "_blank");
    }
  };

  return (
    <Card elevation={4}>
      <CardContent>

        <Typography variant="h6" gutterBottom>
          📷 Camera Status
        </Typography>

        <Chip
          label={status}
          color={status === "Online" ? "success" : "error"}
          sx={{ mb: 2 }}
        />

        <Box
          sx={{
            height: 220,
            borderRadius: 2,
            overflow: "hidden",
            border: "1px solid #ddd",
            mb: 2,
            backgroundColor: "#000",
          }}
        >
          {status === "Online" && streamUrl ? (
            <img
              src={streamUrl}
              alt="ESP32 Camera"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          ) : (
            <Box
              sx={{
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "white",
              }}
            >
              Camera Offline
            </Box>
          )}
        </Box>

        <Button
          variant="contained"
          fullWidth
          startIcon={<VideocamIcon />}
          onClick={handleOpenStream}
        >
          Open Live Stream
        </Button>

      </CardContent>
    </Card>
  );
}