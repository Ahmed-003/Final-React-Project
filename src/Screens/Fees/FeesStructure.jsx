import React from "react";
import { Box, Card, CardContent, Typography } from "@mui/material";
import Sidebar from "../../Components/Navbar/Navbar";

const feeData = [
  { className: "Class 1", monthly: 500, yearly: 6000 },
  { className: "Class 2", monthly: 600, yearly: 7200 },
  { className: "Class 3", monthly: 700, yearly: 8400 },
  { className: "Class 4", monthly: 800, yearly: 9600 },
  { className: "Class 5", monthly: 800, yearly: 9600 },
  { className: "Class 6", monthly: 800, yearly: 9600 },
  { className: "Class 7", monthly: 800, yearly: 9600 },
  { className: "Class 8", monthly: 800, yearly: 9600 },
  { className: "Class 9", monthly: 800, yearly: 9600 },
  { className: "Class 10", monthly: 800, yearly: 9600 },
];

const FeeStructure = () => {
  return (
    <Box>
        <Sidebar/>
        <Box sx={{ p: 4 , ml:30 , '@media (max-width:1116px)': { ml: 0, mr: 0 }, }}>
      {/* Page Heading */}
      <Typography
        variant="h4"
        align="center"
        sx={{ mb: 4, fontWeight: "bold", textDecoration: "underline"  }}
      >
        Fees Structure
      </Typography>

      {/* Fee Cards */}
      {feeData.map((fee, index) => (
        <Card
          key={index}
          sx={{
            borderRadius: 3,
            boxShadow: 3,
            mb: 3,
            width: "100%", 
            maxWidth: "1000px", 
            mx: "auto", 
            "&:hover": { boxShadow: 6 },
          }}
        >
          <CardContent>
            <Typography
              variant="h6"
              align="right"
              sx={{ fontWeight: "bold", mb: 1 , textAlign:"center" }}
            >
              {fee.className}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#1976d2" }}
            >
              Monthly Fee:{" "}
              <Typography
                component="span"
                sx={{ float: "right", fontWeight: 600, color: "#1976d2"  }}
              >
                Rs:{fee.monthly}
              </Typography>
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, mt: 1 }}
            >
              Yearly Fee:{" "}
              <Typography
                component="span"
                sx={{ float: "right", fontWeight: 600 }}
              >
                Rs:{fee.yearly}
              </Typography>
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
    </Box>
  );
};

export default FeeStructure;
