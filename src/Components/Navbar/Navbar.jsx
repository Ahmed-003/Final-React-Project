import React, { useState } from "react";
import {
  Drawer,
  IconButton,
  List,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  useMediaQuery,
  AppBar,
  Toolbar,
  Button,
  Divider,
  Box,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { keyframes } from "@mui/system";


const drawerWidth = 250;

const Sidebar = ({ children }) => {
  const [open, setOpen] = useState(false); // mobile drawer
  const [expanded, setExpanded] = useState(null); // accordion state
  const [initialOpen, setInitialOpen] = useState(true); // first load flag
  const isMobile = useMediaQuery("(max-width:1116px)");
  const navigate = useNavigate();
  const location = useLocation();

  const sections = [
    {
      title: "Students",
      links: [
        { label: "Student Registration", path: "/students/student-add" },
        { label: "Student List", path: "/students/list" },
      ],
    },
    {
      title: "Teachers",
      links: [
        { label: "Teacher Registration", path: "/teachers/teacher-add" },
        { label: "Teacher List", path: "/teachers/teachers-list" },
      ],
    },
    {
      title: "Subjects",
      links: [
        { label: "Add Subject", path: "/subjects/subject-add" },
        { label: "Subject List", path: "/subjects/subjects-list" },
      ],
    },
    {
      title: "School",
      links: [
        { label: "Student Registration", path: "/students/student-Registration" },
        { label: "Teacher Registration", path: "/Teachers/Teachers-Registration" },
      ],
    },
    {
      title: "Class",
      links: [
        { label: "Class Form", path: "/class/class-form" },
        { label: "Class List", path: "/class/class-list" },
      ],
    },
    {
      title: "Fees",
      links: [
        { label: "Fee Structure", path: "/fees/fee-structure" },
        { label: "Fee Voucher", path: "/fees/fee-voucher" },
        { label: "Fee Submission", path: "/fees/fee-submission" },
        { label: "Submitted Fees", path: "/fees/Submitted-Fees" },
      ],
    },
    {
      title: "Exam",
      links: [
        { label: "Exam Schedule", path: "/Exams/Schedule" },
      ],
    },
  ];

  const heartbeat = keyframes`
  0% { transform: scale(1); }
  25% { transform: scale(1.1); }
  50% { transform: scale(1); }
  75% { transform: scale(1.1); }
  100% { transform: scale(1); }
`;

  const handleLogout = () => {
    localStorage.removeItem("userData");
    localStorage.removeItem("userId");
    navigate("/login");
  };

  const handleAccordionChange = (title) => {
    setExpanded((prev) => (prev === title ? null : title));
    if (initialOpen) setInitialOpen(false);
  };

  const drawerContent = (
    <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
      {/* Close button for mobile */}
      {isMobile && (
        <Box sx={{ display: "flex", justifyContent: "flex-end", p: 1 }}>
          <IconButton onClick={() => setOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>
      )}

      <List sx={{ p: 0 }}>
        {sections.map((section) => {
          const isSectionActive = section.links.some(
            (link) => link.path === location.pathname
          );
          const isExpanded =
            expanded === section.title || (initialOpen && isSectionActive);

          return (
            <Box key={section.title}>
              <Accordion
                expanded={isExpanded}
                onChange={() => handleAccordionChange(section.title)}
                sx={{ background: "transparent", boxShadow: "none" }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography>{section.title}</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 0 }}>
                  {section.links.map((link, index) => {
                    const isActive = location.pathname === link.path;
                    return (
                      <React.Fragment key={link.path}>
                        <Typography
                          component={Link}
                          to={link.path}
                          sx={{
                            ...linkStyle,
                            ...(isActive && activeLinkStyle),
                          }}
                          onClick={() => {
                            if (isMobile) setOpen(false);
                          }}
                        >
                          {link.label}
                        </Typography>
                        {index < section.links.length - 1 && <Divider />}
                      </React.Fragment>
                    );
                  })}
                </AccordionDetails>
              </Accordion>
              <Divider />
            </Box>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      {/* AppBar */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          background: "#1976d2",
        }}
      >
        <Toolbar>
          {isMobile && (
            <IconButton
              edge="start"
              color="inherit"
              aria-label="menu"
              onClick={() => setOpen(true)}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}
          <Typography
            onClick={() => navigate("/")}
            variant="h6"
            sx={{ flexGrow: 1, cursor: "pointer" }}
          >
            School Management
          </Typography>
          <Button
  onClick={handleLogout}
  sx={{
    color: "#fff",
    border: "1px solid #fff",
    borderRadius: "8px",
    background: "linear-gradient(90deg, #1e3c72, #2a5298, #1e3c72)",
    backgroundSize: "400% 400%",
    fontWeight: 600,
    padding: "6px 20px",
    animation: `${heartbeat} 8s infinite`, // continuous heartbeat
    transition: "all 0.3s ease",
    "&:hover": {
      boxShadow: "0 6px 15px rgba(0,0,0,0.4)",
      backgroundPosition: "right",
    },
  }}
>
  Logout
</Button>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Drawer
        variant={isMobile ? "temporary" : "permanent"}
        open={isMobile ? open : true}
        onClose={() => setOpen(false)}
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            mt: isMobile ? 7 : 8,
            backgroundColor: "#f5f5f5",
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            transition: "transform 0.3s ease-in-out", // smooth transition
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Page Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          mt: 8,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

const linkStyle = {
  display: "flex",
  alignItems: "center",
  width: "100%",
  px: 3,
  py: 1,
  textDecoration: "none",
  color: "black",
  fontWeight: 500,

  transition: "all 0.3s ease",
  background: "transparent",
  "&:hover": {
    background: "linear-gradient(90deg, #1e3c72, #2a5298)",
    color: "#fff",

    boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
  },
};

const activeLinkStyle = {
  background: "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
  color: "#fff",
  fontWeight: 600,
  boxShadow: "0 4px 10px rgba(0,0,0,0.5)",
};


export default Sidebar;
