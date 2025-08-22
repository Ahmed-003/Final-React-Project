import React from "react";
import Sidebar from "../Components/Navbar/Navbar";
import { Typography, Box } from "@mui/material";
import { keyframes } from "@emotion/react";

// Fade-in + subtle bounce animation
const fadeInBounce = keyframes`
  0% {
    opacity: 0;
    transform: translateY(-20px) scale(0.95);
  }
  50% {
    opacity: 1;
    transform: translateY(5px) scale(1.05);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const Dashboard = () => {
  return (
    <div>
      <Sidebar />

      {/* Main Content */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 25,
        }}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          sx={{
            animation: `${fadeInBounce} 1.5s ease-in-out`,
            background: "linear-gradient(90deg, #ff6ec4, #7873f5)",
            border: "3px solid #7873f5",      // Border
            borderRadius: "15px",             // Rounded corners
            padding: "10px 20px",             // Spacing inside border
            boxShadow: "0 4px 15px rgba(120, 115, 245, 0.3)", // Subtle shadow
            textAlign: "center",
          }}
        >
          Welcome
        </Typography>
      </Box>
    </div>
  );
};

export default Dashboard;
