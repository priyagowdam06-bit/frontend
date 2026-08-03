import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";

export default function NotificationCard({ notifications = [] }) {
  return (
    <Card elevation={4}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          🔔 Recent Notifications
        </Typography>

        {notifications.length === 0 ? (
          <Typography color="text.secondary">
            No notifications available.
          </Typography>
        ) : (
          <List>
            {notifications.map((notification, index) => (
              <div key={index}>
                <ListItem disablePadding>
                  <ListItemText
                    primary={notification.title}
                    secondary={notification.time}
                  />
                </ListItem>

                {index !== notifications.length - 1 && <Divider />}
              </div>
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  );
}