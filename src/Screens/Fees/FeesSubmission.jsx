import { Box, Button, MenuItem, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import Sidebar from '../../Components/Navbar/Navbar'
import Swal from 'sweetalert2'
import { db } from '../../config/firebase'
import { addDoc, collection } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'

const FeesSubmission = () => {

  const [name, setName] = useState("")
  const [classdata, setClassData] = useState("")
  const [amount, setAmount] = useState("")
  const [payment, setPayment] = useState("")
  const navigate = useNavigate()




  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const adddata = await addDoc(collection(db, "fees"), {
        name,
        classdata,
        amount,
        payment,
      });
      Swal.fire({
        title: "Fees Submitted",
        icon: "success",
        draggable: true
      });



      // Reset form
      setName("")
      setClassData("")
      setAmount("")
      setPayment("")
      navigate("/fees/Submitted-Fees")


    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Failed to register student.");
    }
  };




  return (
    <Box>
      {/* Sidebar */}
      <Box>
        <Sidebar />
      </Box>

      {/* Form */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          flex: 1,
          pl: 8,
          pr: 8,
          pb: 8,
          ml: 60,
          mr: 40,
          mt: 3,
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
          '@media (max-width:1116px)': { ml: 0, mr: 0 },
        }}
      >
        <Typography
          variant="h1"
          sx={{
            textAlign: "center",
            fontSize: '22px',
            fontWeight: 600,
            color: '#1976d2',
            fontFamily: 'Roboto, sans-serif',
            letterSpacing: '0.5px',
            lineHeight: 1.4,
            mb: 2,
          }}
        >
          Fees Submission
        </Typography>

        <TextField onChange={(e) => setName(e.target.value)} label="Name" required />
        <TextField onChange={(e) => setClassData(e.target.value)} label="Class" required />
        <TextField onChange={(e) => setAmount(e.target.value)} label="Amount" required />

        {/* 👇 Payment Method Dropdown */}
        <TextField
          label="Payment Method"
          select
          required
          defaultValue=""
          onChange={(e) => setPayment(e.target.value)}
        >
          <MenuItem value="cash">Cash</MenuItem>
          <MenuItem value="card">Credit/Debit Card</MenuItem>
          <MenuItem value="bank">Bank Transfer</MenuItem>
          <MenuItem value="jazzcash">JazzCash</MenuItem>
          <MenuItem value="easypaisa">EasyPaisa</MenuItem>
        </TextField>

        <Button type="submit" variant="contained" color="primary">
          Submit
        </Button>
      </Box>
    </Box>
  )
}

export default FeesSubmission
