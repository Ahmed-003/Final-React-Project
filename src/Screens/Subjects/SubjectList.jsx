import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../../config/firebase";
import { Box, CircularProgress } from "@mui/material";
import Sidebar from "../../Components/Navbar/Navbar";
import StudentsTable from "../../Components/Table/Table";


const SubjectList = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true); 


  
  

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "subjects"));
        const subjectsData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setSubjects(subjectsData);
      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setLoading(false); // stop loader
      }
    };
    fetchSubjects();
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
            buttonText="Add Subject"
            buttonPath="/subjects/subject-add"
            heading="Subjects List"
            rows={subjects}
            columns={[
              { field: "id", headerName: "ID" },
              { field: "subject", headerName: "Subject Name" },
              { field: "className", headerName: "Class" },
              { field: "group", headerName: "Group" },

            ]}
          />
        )}
      </Box>
    </Box>
  );
};

export default SubjectList;
