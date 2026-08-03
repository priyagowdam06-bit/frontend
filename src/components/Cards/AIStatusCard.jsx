import { Card, CardContent, Typography, Chip } from "@mui/material";

export default function AIStatusCard({
  status = "Active",
  model = "CNN + MPU6050",
  confidence = "98%"
}) {
  return (
    <Card elevation={4}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          🤖 AI Status
        </Typography>

        <Chip
          label={status}
          color="success"
          sx={{ mb: 2 }}
        />

        <Typography>
          <strong>Model:</strong> {model}
        </Typography>

        <Typography>
          <strong>Confidence:</strong> {confidence}
        </Typography>

        <Typography sx={{ mt: 2 }}>
          AI Monitoring Active
        </Typography>
      </CardContent>
    </Card>
  );
}