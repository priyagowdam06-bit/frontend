import {
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
} from "@mui/material";

export default function AIHistoryTable({ history }) {
  return (
    <Paper
      elevation={4}
      sx={{
        mt: 4,
        p: 2,
        borderRadius: 3,
      }}
    >
      <Typography
        variant="h6"
        fontWeight="bold"
        mb={2}
      >
        📋 AI Analysis History
      </Typography>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell><b>Time</b></TableCell>
            <TableCell><b>Emotion</b></TableCell>
            <TableCell><b>Risk</b></TableCell>
            <TableCell><b>Walking</b></TableCell>
            <TableCell><b>Steps</b></TableCell>
            <TableCell><b>Speed</b></TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {history.map((item, index) => (
            <TableRow key={index}>
              <TableCell>
                {new Date(item.createdAt).toLocaleTimeString()}
              </TableCell>

              <TableCell>{item.emotion}</TableCell>

              <TableCell>{item.riskLevel}</TableCell>

              <TableCell>{item.walkingPattern}</TableCell>

              <TableCell>{item.steps}</TableCell>

              <TableCell>{item.speed}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}