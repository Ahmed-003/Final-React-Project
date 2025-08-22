import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { toast } from "react-toastify";
import { auth, db } from "../config/firebase";
import { Link, useNavigate } from "react-router-dom";
import {
    Box,
    Button,
    Checkbox,
    FormControlLabel,
    TextField,
    Typography,
    Card,
} from "@mui/material";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        if (!email || !password) {
            toast.error("Required Fields are missing", { position: "bottom-right" });
            return;
        }

        signInWithEmailAndPassword(auth, email, password)
            .then(async (userCredentials) => {
                let Uid = userCredentials.user.uid;
                localStorage.setItem("userId", Uid);

                const getData = await getDoc(doc(db, "users", Uid));
                localStorage.setItem("userData", JSON.stringify(getData.data()));

                toast.success("Login Successfully!", { position: "bottom-right" });
                navigate("/")
            })
            .catch((err) => {
                toast.error(err.message, { position: "bottom-right" });
            });
    };

    // ✅ Shared styles for inputs
    const inputStyles = {
        "& .MuiOutlinedInput-root": {
            "& fieldset": {
                borderColor: "rgba(255,255,255,0.3)", // halka light border
            },
            "&:hover fieldset": {
                borderColor: "#ff6ec4", // hover pink
            },
            "&.Mui-focused fieldset": {
                borderColor: "#7873f5", // focus purple-blue
                boxShadow: "0 0 6px rgba(120,115,245,0.5)", // halka glow
            },
        },
        input: { color: "white" },
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #1f1c2c, #928DAB)",
            }}
        >
            <Card
                sx={{
                    width: 400,
                    p: 4,
                    borderRadius: 4,
                    background: "rgba(20,20,30,0.95)",
                    color: "white",
                    position: "relative",
                    overflow: "hidden",
                    "&::before": {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        borderRadius: 4,
                        padding: "2px",
                        background:
                            "linear-gradient(270deg, #ff6ec4, #7873f5, #4ade80, #facc15)",
                        backgroundSize: "600% 600%",
                        animation: "gradientBorder 6s ease infinite",
                        WebkitMask:
                            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                        WebkitMaskComposite: "destination-out",
                        maskComposite: "exclude",
                        zIndex: 0,
                    },
                    "& > *": { position: "relative", zIndex: 1 },
                    "@keyframes gradientBorder": {
                        "0%": { backgroundPosition: "0% 50%" },
                        "50%": { backgroundPosition: "100% 50%" },
                        "100%": { backgroundPosition: "0% 50%" },
                    },
                }}
            >
                <Typography variant="h4" textAlign="center" mb={3}>
                    Login
                </Typography>
                <form onSubmit={handleLogin}>
                    <TextField
                        fullWidth
                        label="Email"
                        variant="outlined"
                        margin="normal"
                        onChange={(e) => setEmail(e.target.value)}
                        InputLabelProps={{ style: { color: "#aaa" } }}
                        InputProps={{ style: { color: "white" } }}
                        sx={inputStyles}
                    />
                    <TextField
                        fullWidth
                        label="Password"
                        type="password"
                        variant="outlined"
                        margin="normal"
                        onChange={(e) => setPassword(e.target.value)}
                        InputLabelProps={{ style: { color: "#aaa" } }}
                        InputProps={{ style: { color: "white" } }}
                        sx={inputStyles}
                    />

                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={remember}
                                onChange={(e) => setRemember(e.target.checked)}
                                sx={{ color: "white" }}
                            />
                        }
                        label="Remember Me"
                    />

                    <Button
                        fullWidth
                        type="submit"
                        disabled={!email || !password || !remember}
                        sx={{
                            mt: 2,
                            py: 1.5,
                            fontSize: "16px",
                            fontWeight: "bold",
                            borderRadius: "30px",
                            position: "relative",
                            overflow: "hidden",
                            color: "white",
                            background: "rgba(30,30,40,0.9)",
                            border: "none",
                            "&::before": {
                                content: '""',
                                position: "absolute",
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                borderRadius: "30px",
                                padding: "2px",
                                background:
                                    "linear-gradient(270deg, #ff6ec4, #7873f5, #4ade80, #facc15)",
                                backgroundSize: "600% 600%",
                                animation: "gradientBorder 6s ease infinite",
                                WebkitMask:
                                    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                                WebkitMaskComposite: "destination-out",
                                maskComposite: "exclude",
                                zIndex: 0,
                            },
                            "&:hover": {
                                background: "rgba(40,40,60,0.95)",
                                boxShadow: "0 0 15px rgba(255,110,196,0.6)",
                            },
                            "&.Mui-disabled": {
                                background: "rgba(60,60,70,0.8)",
                                color: "#aaa",
                                boxShadow: "none",
                                "&::before": {
                                    background: "gray",
                                    animation: "none",
                                },
                            },
                            "& > *": { position: "relative", zIndex: 1 },
                            "@keyframes gradientBorder": {
                                "0%": { backgroundPosition: "0% 50%" },
                                "50%": { backgroundPosition: "100% 50%" },
                                "100%": { backgroundPosition: "0% 50%" },
                            },
                        }}
                    >
                        Login
                    </Button>
                </form>

                <Typography mt={3} textAlign="center" variant="body2" color="#bbb">
                    Don’t have an account?{" "}
                    <Link
                        to="/signup"
                        style={{
                            color: "#ff6ec4",
                            textDecoration: "none",
                            fontWeight: "bold",
                        }}
                    >
                        Sign up
                    </Link>
                </Typography>
            </Card>
        </Box>
    );
};

export default Login;
