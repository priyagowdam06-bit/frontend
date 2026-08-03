import { Box, Toolbar } from "@mui/material";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />

      <Navbar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          ml: "250px",
        }}
      >
        <Toolbar />

        {children}
      </Box>
    </Box>
  );
}