import { Card, CardContent, Typography, Chip } from "@mui/material";

export default function SIMStatusCard({
  network = "Jio 4G",
  signal = "-68 dBm",
  internet = "Connected",
}) {
  return (
    <Card elevation={4}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          📶 SIM Status
        </Typography>

        <Chip
          label={internet}
          color={internet === "Connected" ? "success" : "error"}
          sx={{ mb: 2 }}
        />

        <Typography>
          <strong>Network:</strong> {network}
        </Typography>

        <Typography>
          <strong>Signal:</strong> {signal}
        </Typography>

        <Typography sx={{ mt: 2 }}>
          GSM Module Online
        </Typography>
      </CardContent>
    </Card>
  );
}