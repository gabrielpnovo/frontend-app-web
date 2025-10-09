import React from "react";

import {
  Box,
  Button,
  Typography,
  Link,
} from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import { FaGithub } from "react-icons/fa";

export default function LoginForm() {
  

  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:8080/oauth2/authorization/google";
  };

  const handleGithubLogin = () => {
    window.location.href = "http://localhost:8080/oauth2/authorization/github";
  };

  return (
    <Box component="form" sx={{ mt: 1, width: "100%" }}>
      <Button
        fullWidth
        variant="outlined"
        startIcon={<GoogleIcon />}
        onClick={handleGoogleLogin}
      >
        Autenticar pelo Google
      </Button>

      <Button
        fullWidth
        variant="outlined"
        startIcon={<FaGithub />}
        onClick={handleGithubLogin}
        sx={{ mt: 2 }}
      >
        Autenticar pelo Github
      </Button>

      <Typography variant="body2" align="center" sx={{ mt: 3 }}>
        Todos os direitos reservados aos <Link underline="hover"> Unidos - Grupo 2 </Link>
      </Typography>
    </Box>
  );
}
