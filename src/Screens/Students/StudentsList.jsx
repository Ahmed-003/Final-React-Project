import React, { useEffect, useState } from 'react';
import Sidebar from '../../Components/Navbar/Navbar';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../config/firebase';
import StudentsTable from '../../Components/Table/Table';
import { Box, CircularProgress } from '@mui/material';

const StudentsList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true); 

  
  

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "students"));
        const studentsData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setStudents(studentsData);
      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setLoading(false); // stop loader
      }
    };
    fetchStudents();
  }, []);

  return (
    <Box>
      <Box>
        <Sidebar />
      </Box>
      <Box
        sx={{
          ml: 35,
          mr: 6,
          '@media (max-width:1000px)': { ml: 0, mr: 0 },
        }}
      >
        {loading ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '50vh',
            }}
          >
            <CircularProgress color="primary" />
          </Box>
        ) : (
          <StudentsTable
            buttonText="Add Student"
            buttonPath="/students/student-add"
            heading="Students List"
            rows={students}
            columns={[
              { field: "id", headerName: "ID" },
              { field: "firstName", headerName: "First Name" },
              { field: "lastName", headerName: "Last Name" },
              { field: "fatherName", headerName: "Father Name" },
              { field: "email", headerName: "Email" },
              { field: "className", headerName: "Class" },
            ]}
          />
        )}
      </Box>
    </Box>
  );
};

export default StudentsList;
