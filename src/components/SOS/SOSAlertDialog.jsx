import { useEffect, useRef } from "react";

import {
  Dialog,
  DialogContent,
  Typography,
  Box,
  Button,
  Chip,
  Stack,
} from "@mui/material";

import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import RoomIcon from "@mui/icons-material/Room";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import emergencySound from "../../assets/sounds/emergency.mp3";

export default function SOSAlertDialog({
  open,
  sosData,
  onClose,
}) {
  const audioRef = useRef(null);

  useEffect(() => {
    if (open) {
      audioRef.current
        ?.play()
        .catch((err) =>
          console.log("Autoplay blocked:", err)
        );
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
  }, [open]);

  if (!sosData) return null;

  const googleMapsUrl = `https://www.google.com/maps?q=${sosData.latitude},${sosData.longitude}`;

  return (
    <>
      <Dialog
        open={open}
        fullScreen
      >
        <DialogContent
          sx={{
            bgcolor: "#220000",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              width: 700,
              maxWidth: "95%",
              bgcolor: "#ffffff",
              borderRadius: 4,
              overflow: "hidden",
              boxShadow: 10,
            }}
          >
            {/* HEADER */}

            <Box
              sx={{
                bgcolor: "#d32f2f",
                color: "#fff",
                textAlign: "center",
                p: 4,
                animation: "flash 1s infinite",
                "@keyframes flash": {
                  "0%": {
                    opacity: 1,
                  },
                  "50%": {
                    opacity: 0.4,
                  },
                  "100%": {
                    opacity: 1,
                  },
                },
              }}
            >
              <WarningAmberIcon
                sx={{
                  fontSize: 80,
                }}
              />

              <Typography
                variant="h3"
                fontWeight="bold"
              >
                🚨 EMERGENCY SOS ALERT 🚨
              </Typography>

              <Typography mt={2}>
                Immediate Guardian Attention Required
              </Typography>
            </Box>

            {/* BODY */}

            <Box p={4}>
              <Stack spacing={3}>
                <Chip
                  icon={<PhoneInTalkIcon />}
                  color="error"
                  label="SOS ACTIVATED"
                />

                <Typography variant="h6">
                  👤 Device ID
                </Typography>

                <Typography variant="body1">
                  {sosData.deviceId}
                </Typography>

                <Typography variant="h6">
                  📍 Latitude
                </Typography>

                <Typography variant="body1">
                  {sosData.latitude}
                </Typography>

                <Typography variant="h6">
                  📍 Longitude
                </Typography>

                <Typography variant="body1">
                  {sosData.longitude}
                </Typography>

                <Typography variant="h6">
                  <AccessTimeIcon
                    sx={{
                      mr: 1,
                      verticalAlign: "middle",
                    }}
                  />
                  Time
                </Typography>

                <Typography>
                  {new Date(
                    sosData.timestamp
                  ).toLocaleString()}
                </Typography>

                <Typography variant="h6">
                  📝 Message
                </Typography>

                <Typography>
                  {sosData.message ||
                    "Emergency assistance required"}
                </Typography>

                <Stack
                  direction="row"
                  spacing={2}
                >
                  <Button
                    variant="contained"
                    color="error"
                    startIcon={<RoomIcon />}
                    onClick={() =>
                      window.open(
                        googleMapsUrl,
                        "_blank"
                      )
                    }
                  >
                    Open in Google Maps
                  </Button>

                  <Button
                    variant="contained"
                    color="success"
                    startIcon={<CheckCircleIcon />}
                    onClick={() => {
                      if (audioRef.current) {
                        audioRef.current.pause();
                        audioRef.current.currentTime = 0;
                      }

                      onClose();
                    }}
                  >
                    Acknowledge
                  </Button>
                </Stack>
              </Stack>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>

      <audio
        ref={audioRef}
        src={emergencySound}
        loop
      />
    </>
  );
}