import { Link, useLocation } from "react-router-dom";

import {
  Drawer,
  Toolbar,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PersonIcon from "@mui/icons-material/Person";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import SosIcon from "@mui/icons-material/Sos";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import MemoryIcon from "@mui/icons-material/Memory";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";

const drawerWidth = 250;

const menuItems = [
  { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },

  // NEW
  { text: "Child Profile", icon: <PersonIcon />, path: "/profile" },

  { text: "Live GPS", icon: <LocationOnIcon />, path: "/gps" },
  { text: "Alerts", icon: <WarningAmberIcon />, path: "/alerts" },
  { text: "SOS", icon: <SosIcon />, path: "/sos" },
  { text: "Camera", icon: <CameraAltIcon />, path: "/camera" },
  {
  text: "AI Analysis",
  icon: <SmartToyIcon />,
  path: "/ai",
},
  { text: "Analytics", icon: <AnalyticsIcon />, path: "/analytics" },
  { text: "Device", icon: <MemoryIcon />, path: "/device" },
  { text: "Settings", icon: <SettingsIcon />, path: "/settings" },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
        },
      }}
    >
      <Toolbar>
        <Box>
          <Typography variant="h6" fontWeight="bold">
            Smart Shoe
          </Typography>

          <Typography variant="body2">
            Guardian Dashboard
          </Typography>
        </Box>
      </Toolbar>

      <List>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.text}
            component={Link}
            to={item.path}
            selected={location.pathname === item.path}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>

            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}

        <ListItemButton>
          <ListItemIcon>
            <LogoutIcon />
          </ListItemIcon>

          <ListItemText primary="Logout" />
        </ListItemButton>
      </List>
    </Drawer>
  );
}