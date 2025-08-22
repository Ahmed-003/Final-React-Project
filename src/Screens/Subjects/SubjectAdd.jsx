import { addDoc, collection } from "firebase/firestore";
import { useState } from "react";
import { db } from "../../config/firebase";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { Box, Button, FormControlLabel, FormLabel, Radio, RadioGroup, TextField, Typography } from "@mui/material";
import Sidebar from "../../Components/Navbar/Navbar";


const SubjectAdd = () => {
    const [subject, setSubject] = useState('')
    const [className, setClassName] = useState('');
    const [group, setGroup] = useState('');
    const navigate = useNavigate()

    
    

    
    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
       const adddata =  await addDoc(collection(db, "subjects"), {
          subject,
          className,
          group,
        });
        Swal.fire({
          title: "Subject Added",
          icon: "success",
          draggable: true
        });
        console.log(adddata);
        navigate("/subjects/subjects-list")
  
        // Reset form
        setSubject('');
        setClassName('');
        setGroup('');
        
        
  
      } catch (error) {
        console.error("Error adding document: ", error);
        alert("Failed to register Teacher.");
      }
    };
  return (
    <div>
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
          gap: 2 ,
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
          Subject Add
        </Typography>
        <TextField
          label="Subject Name"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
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

        <FormLabel>Select Group</FormLabel>
        <RadioGroup
          row
          value={group}
          onChange={(e) => setGroup(e.target.value)}
        >
          <FormControlLabel value="General Science" control={<Radio />} label="General Science" />
          <FormControlLabel value="Pre-Engineering" control={<Radio />} label="Pre-Engineering" />
        </RadioGroup>

        <Button type="submit" variant="contained" color="primary">
          Add Subject
        </Button>
      </Box>
    </Box>
    </div>
  )
}

export default SubjectAdd
