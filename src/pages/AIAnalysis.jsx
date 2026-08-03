import { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Typography,
  CircularProgress,
} from "@mui/material";

import SmartToyIcon from "@mui/icons-material/SmartToy";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import DirectionsWalkIcon from "@mui/icons-material/DirectionsWalk";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import HikingIcon from "@mui/icons-material/Hiking";

import AIStatCard from "../components/AI/AIStatCard";
import AIHistoryTable from "../components/AI/AIHistoryTable";
import ActivityChart from "../components/Charts/ActivityChart";
import SpeedChart from "../components/Charts/SpeedChart";

import {
  getLatestAnalysis,
  getAIHistory,
} from "../services/aiService";

import socket from "../services/socket";

export default function AIAnalysis() {
  const [loading, setLoading] = useState(true);
  const [analysis, setAnalysis] = useState(null);
  const [history, setHistory] = useState([]);

  const loadAnalysis = async () => {
    try {
      const latest = await getLatestAnalysis();
      const historyData = await getAIHistory();

      if (latest.success) {
        setAnalysis(latest.data);
      }

      if (historyData.success) {
        setHistory(historyData.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalysis();

    // Listen for live updates from backend
    socket.on("ai-update", (newAnalysis) => {
      console.log("📡 Live AI Update:", newAnalysis);

      setAnalysis(newAnalysis);

      setHistory((prev) => [newAnalysis, ...prev]);
    });

    return () => {
      socket.off("ai-update");
    };
  }, []);

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="80vh"
      >
        <CircularProgress size={70} />
      </Box>
    );
  }

  return (
    <Box p={3}>
      <Typography variant="h4" fontWeight="bold" mb={4}>
        🤖 AI Analysis Dashboard
      </Typography>

      {/* Statistics Cards */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <AIStatCard
            title="AI Status"
            value="ONLINE"
            icon={<SmartToyIcon fontSize="inherit" />}
            color="#2E7D32"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <AIStatCard
            title="Emotion"
            value={analysis?.emotion || "Unknown"}
            icon={<EmojiEmotionsIcon fontSize="inherit" />}
            color="#1976D2"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <AIStatCard
            title="Risk Level"
            value={analysis?.riskLevel || "Low"}
            icon={<WarningAmberIcon fontSize="inherit" />}
            color={
              analysis?.riskLevel === "High"
                ? "#D32F2F"
                : analysis?.riskLevel === "Medium"
                ? "#F57C00"
                : "#2E7D32"
            }
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <AIStatCard
            title="Walking Pattern"
            value={analysis?.walkingPattern || "Normal"}
            icon={<DirectionsWalkIcon fontSize="inherit" />}
            color="#6A1B9A"
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <AIStatCard
            title="Steps"
            value={analysis?.steps || 0}
            icon={<HikingIcon fontSize="inherit" />}
            color="#00897B"
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <AIStatCard
            title="Speed"
            value={`${analysis?.speed || 0} m/s`}
            icon={<DirectionsRunIcon fontSize="inherit" />}
            color="#1565C0"
          />
        </Grid>
      </Grid>

      {/* Recommendation */}
      <Box
        mt={4}
        p={3}
        sx={{
          bgcolor: "#fff",
          borderRadius: 3,
          boxShadow: 3,
        }}
      >
        <Typography
          variant="h5"
          fontWeight="bold"
          gutterBottom
        >
          💡 AI Recommendation
        </Typography>

        <Typography variant="body1">
          {analysis?.recommendation ||
            "No recommendation available."}
        </Typography>
      </Box>

      {/* Charts */}
      <Grid container spacing={3} mt={2}>
        <Grid item xs={12} md={6}>
          <ActivityChart history={history} />
        </Grid>

        <Grid item xs={12} md={6}>
          <SpeedChart history={history} />
        </Grid>
      </Grid>

      {/* History */}
      <AIHistoryTable history={history} />
    </Box>
  );
}