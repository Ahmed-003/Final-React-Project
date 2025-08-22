import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../../config/firebase";
import { Box, CircularProgress } from "@mui/material";
import Sidebar from "../../Components/Navbar/Navbar";
import StudentsTable from "../../Components/Table/Table";

const TeachersList = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true); 

  
  

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "teachers"));
        const teachersData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setTeachers(teachersData);
      } catch (error) {
        console.error("Error fetching teachers:", error);
      } finally {
        setLoading(false); // stop loader
      }
    };
    fetchTeachers();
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
            buttonText="Add Teacher"
            buttonPath="/teachers/teacher-add"
            heading="Teachers List"
            columns={[
                { field: "id", headerName: "ID" },
                { field: "firstName", headerName: "First Name" },
                { field: "lastName", headerName: "Last Name" },
                { field: "fatherName", headerName: "Father Name" },
                { field: "email", headerName: "Email" },
                { field: "className", headerName: "Class" },

              ]}
            rows={teachers}
          />
        )}
      </Box>
    </Box>
  );
};

export default TeachersList;
