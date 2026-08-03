import { useEffect, useState } from "react";

import {
  Card,
  CardContent,
  Typography,
  Grid,
  CircularProgress,
} from "@mui/material";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { getActivityAnalytics } from "../../services/activityService";

const COLORS = ["#4CAF50", "#2196F3", "#FF9800"];

export default function ActivityAnalyticsCard() {
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchActivity = async () => {
    try {
      const response = await getActivityAnalytics("SHOE-1784356643105");

      if (response.success) {
        setActivity(response.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivity();

    const interval = setInterval(() => {
      fetchActivity();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <Card elevation={4}>
        <CardContent>
          <CircularProgress />
        </CardContent>
      </Card>
    );
  }

  if (!activity) {
    return (
      <Card elevation={4}>
        <CardContent>
          <Typography color="error">
            Failed to load activity analytics.
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card elevation={4}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          📊 Activity Analytics
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Typography>
              👣 Steps : {activity.steps}
            </Typography>

            <Typography>
              🚶 Walking : {activity.walkingTime}
            </Typography>

            <Typography>
              🧍 Standing : {activity.standingTime}
            </Typography>

            <Typography>
              🛌 Resting : {activity.restingTime}
            </Typography>

            <Typography color="error" sx={{ mt: 2 }}>
              🚨 Falls Today : {activity.fallCount}
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={activity.chartData}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  outerRadius={70}
                  label
                >
                  {activity.chartData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}