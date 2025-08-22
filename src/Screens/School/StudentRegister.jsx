import React, { useState } from 'react';
import Sidebar from '../../Components/Navbar/Navbar';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { Box, TextField, Button, Radio, RadioGroup, FormControlLabel, FormLabel ,Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const StudentRegister = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [email, setEmail] = useState('');
  const [className, setClassName] = useState('');
  const [gender, setGender] = useState('');
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
     const adddata =  await addDoc(collection(db, "students"), {
        firstName,
        lastName,
        fatherName,
        email,
        className,
        gender,
      });
      Swal.fire({
        title: "Student Added",
        icon: "success",
        draggable: true
      });
      

      // Reset form
      setFirstName('');
      setLastName('');
      setFatherName('');
      setEmail('');
      setClassName('');
      setGender('');
      navigate("/students/list")

    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Failed to register student.");
    }
  };

  return (
    <Box  >
      {/* Sidebar */}
      <Box >
        <Sidebar />
      </Box>

      {/* Form */}

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          flex: 1,
          pl:8,
          pr:8,
          pb:8,
          ml: 60,
          mr: 40,
          mt: 3,
          display: 'flex',
          flexDirection: 'column',
          gap: 1.1 ,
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
          Student Registration
        </Typography>
        <TextField
          label="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />
        <TextField
          label="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
        />
        <TextField
          label="Father Name"
          value={ fatherName}
          onChange={(e) => setFatherName(e.target.value)}
          required
        />
        <TextField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <TextField
          label="Class"
          type="number"
          inputProps={{ min: 1, max: 12 }}
          value={className}
          onChange={(e) => setClassName(e.target.value)}
          required
        />

        <FormLabel>Gender</FormLabel>
        <RadioGroup
          row
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <FormControlLabel value="Male" control={<Radio />} label="Male" />
          <FormControlLabel value="Female" control={<Radio />} label="Female" />
        </RadioGroup>

        <Button type="submit" variant="contained" color="primary">
          Register
        </Button>
      </Box>
    </Box>
  );
};

export default StudentRegister;

