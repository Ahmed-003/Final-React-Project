import "./App.css";
import { ToastContainer } from "react-toastify";
import Signup from "./Screens/Signup";
import Login from "./Screens/Login";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import AuthRoute from "./routes/AuthRoute";
import Dashboard from "./Screens/Dashboard";
import StudentsList from "./Screens/Students/StudentsList";
import StudentForm from "./Screens/Students/StudentForm";
import TeacherForm from "./Screens/Teachers/TeacherForm";
import TeachersList from "./Screens/Teachers/TeacherList";
import SubjectAdd from "./Screens/Subjects/SubjectAdd";
import SubjectList from "./Screens/Subjects/SubjectList";
import ClassForm from "./Screens/Class/ClassForm";
import ClassList from "./Screens/Class/ClassList";
import FeeStructure from "./Screens/Fees/FeesStructure";
import FeeVoucher from "./Screens/Fees/FeeVoucher.JSX";
import FeesSubmission from "./Screens/Fees/FeesSubmission";
import SubmittedFees from "./Screens/Fees/SubmittedFees";
import StudentRegister from "./Screens/School/StudentRegister";
import TeacherRegister from "./Screens/School/TeacherRegister";
import ExamSchedule from "./Screens/Exams/ExamSchedule";



const App = () => {
  return (
    <>
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
        </Route>
        <Route element={<AuthRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students/list" element={<StudentsList />} />
          <Route path="/students/student-add" element={<StudentForm/>} />
          <Route path="/teachers/teacher-add" element={<TeacherForm/>}  />
          <Route path="/teachers/teachers-list" element={<TeachersList/>}  />
          <Route path="/subjects/subject-add" element={<SubjectAdd/>}  />
          <Route path="/subjects/subjects-list" element={<SubjectList/>}  />
          <Route path="/class/class-form" element={<ClassForm/>}  />
          <Route path="/class/class-list" element={<ClassList/>}  />
          <Route path="/fees/fee-structure" element={<FeeStructure/>}  />
          <Route path="/fees/fee-voucher" element={<FeeVoucher/>}  />
          <Route path="/fees/fee-submission" element={<FeesSubmission/>}  />
          <Route path="/fees/Submitted-Fees" element={<SubmittedFees/>}  />
          <Route path="/students/student-Registration" element={<StudentRegister/>}  />
          <Route path="/Teachers/Teachers-Registration" element={<TeacherRegister/>}  />
          <Route path="/Exams/Schedule" element={<ExamSchedule/>}  />
          
        </Route>
      </Routes>


      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
};

export default App;
