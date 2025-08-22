import React from 'react';
import {
    Container,
    Typography,
    Card,
    CardContent,
    Button,
    CssBaseline,
    AppBar,
    Toolbar,
    Box
} from '@mui/material';
import Sidebar from '../../Components/Navbar/Navbar';

const examSchedule = [
    {
        num: 1,
        subject: "Mathematics",
        date: "2024-08-15",
        startTime: "09:00 AM",
        endTime: "12:00 PM",
    },
    {
        num: 1,
        subject: "English",
        date: "2024-08-16",
        startTime: "10:00 AM",
        endTime: "01:00 PM",
    },

    {
        num: 2,
        subject: "Mathematics",
        date: "2024-08-15",
        startTime: "09:00 AM",
        endTime: "12:00 PM",
    },
    {
        num: 2,
        subject: "English",
        date: "2024-08-16",
        startTime: "10:00 AM",
        endTime: "01:00 PM",
    },


];

const ExamSchedule = () => {
    return (
        <Box>
            <Sidebar />
            <Box mt={4} sx={{
                p: 4,
                ml: 35,
                mr: 3,
                "@media (max-width:1116px)": { ml: 0, mr: 0 },
                backgroundColor:"rgb(245, 245, 245);"
            }}>
                <Typography sx={{textAlign:"center"}} variant="h4" gutterBottom>
                    Exam Schedule
                </Typography>
                {examSchedule.map((exam, index) => (
                    <Card variant="outlined" sx={{ mb: 3, mr: 20, ml: 20,"@media (max-width:787px)": { ml: 0, mr: 0 },  }}>
                        <CardContent >
                            <Typography variant="h5" sx={{ pb: 1, }}>
                                Class {exam.num} - {exam.subject}
                            </Typography>
                            <Typography color="textSecondary" sx={{ pb: 1, }}>
                                Date: {exam.date}
                            </Typography>
                            <Typography sx={{ pb: 1, }}>
                                Start Time: {exam.startTime} | End Time: {exam.endTime}
                            </Typography>
                            <Button  variant="contained" color="primary">
                                View Details
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </Box>
        </Box>
    );
};

export default ExamSchedule;
