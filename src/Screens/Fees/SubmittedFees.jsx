import React, { useEffect, useState } from "react";
import { Box, Card, CardContent, Typography, Button } from "@mui/material";
import Sidebar from "../../Components/Navbar/Navbar";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../config/firebase";


const SubmittedFees = () => {
    const [fees , setFee] = useState([])

    useEffect(() => {
        const fetchFees = async () => {
          try {
            const querySnapshot = await getDocs(collection(db, "fees"));
            const feesData = querySnapshot.docs.map((doc) => ({
              id: doc.id,
              ...doc.data(),
            }));
            setFee(feesData);
          } catch (error) {
            console.error("Error fetching students:", error);
          } 
        };
        fetchFees();
      }, []);

      
      


  return (
    <Box>
        <Sidebar/>
        <Box sx={{ p: 4 , ml:30 , '@media (max-width:1116px)': { ml: 0, mr: 0 },  }}>
      {/* Page Heading */}
      <Typography
        variant="h4"
        align="center"
        sx={{ mb: 4, fontWeight: "bold", textDecoration: "underline" }}
      >
        Submitted Fees
      </Typography>

      {/* Voucher Cards */}
      {fees.map((e,i) => (
        <Card
          key={i}
          sx={{
            borderRadius: 3,
            boxShadow: 3,
            mb: 3,
            width: "350px",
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
              sx={{ fontWeight: "bold", mb: 2 , fontSize: 16 }}
            >
              Student Name - {e.name}
            </Typography>

            {/* Class Row */}
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
              Class:
              <Typography
                component="span"
                sx={{ float: "right", fontWeight: 500 }}
              >
                {e.classdata}
              </Typography>
            </Typography>

            {/* Monthly Fee Row */}
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
              Amount:
              <Typography
                component="span"
                sx={{ float: "right", fontWeight: 500 }}
              >
                {e.amount}
              </Typography>
            </Typography>

            {/* Yearly Fee Row */}
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
              Payment:
              <Typography
                component="span"
                sx={{ float: "right", fontWeight: 500 }}
              >
                {e.payment}
              </Typography>
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
    </Box>
  );
};

export default SubmittedFees;
