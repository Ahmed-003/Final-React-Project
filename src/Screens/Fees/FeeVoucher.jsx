import React from "react";
import { Box, Card, CardContent, Typography, Button } from "@mui/material";
import Sidebar from "../../Components/Navbar/Navbar";
import { useNavigate } from "react-router-dom"; // 👈 yahan import

const voucherData = [
  { className: "Class 1", monthly: 500, yearly: 6000 },
  { className: "Class 2", monthly: 600, yearly: 7200 },
  { className: "Class 3", monthly: 700, yearly: 8400 },
  { className: "Class 4", monthly: 800, yearly: 9600 },
];

const FeeVoucher = () => {
  const navigate = useNavigate(); // 👈 navigate hook

  return (
    <Box>
      <Sidebar />
      <Box
        sx={{
          p: 4,
          ml: 30,
          "@media (max-width:1116px)": { ml: 0, mr: 0 },
        }}
      >
        {/* Page Heading */}
        <Typography
          variant="h4"
          align="center"
          sx={{ mb: 4, fontWeight: "bold", textDecoration: "underline" }}
        >
          Fees Voucher
        </Typography>

        {/* Voucher Cards */}
        {voucherData.map((voucher, index) => (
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
              {/* Card Title */}
              <Typography
                variant="h6"
                align="center"
                sx={{ fontWeight: "bold", mb: 2 }}
              >
                Fee Voucher - {voucher.className}
              </Typography>

              {/* Class Row */}
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                Class:
                <Typography
                  component="span"
                  sx={{ float: "right", fontWeight: 500 }}
                >
                  {voucher.className}
                </Typography>
              </Typography>

              {/* Monthly Fee Row */}
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                Monthly Fee:
                <Typography
                  component="span"
                  sx={{ float: "right", fontWeight: 500 }}
                >
                  {voucher.monthly}
                </Typography>
              </Typography>

              {/* Yearly Fee Row */}
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                Yearly Fee:
                <Typography
                  component="span"
                  sx={{ float: "right", fontWeight: 500 }}
                >
                  {voucher.yearly}
                </Typography>
              </Typography>

              {/* Pay Now Button */}
              <Box sx={{ textAlign: "center" }}>
                <Button
                  variant="contained"
                  sx={{ backgroundColor: "#1976d2" }}
                  onClick={() => navigate("/fees/fee-submission")} // 👈 yahan navigation
                >
                  Pay Now
                </Button>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default FeeVoucher;
