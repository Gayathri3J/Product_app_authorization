import React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Link, useNavigate } from 'react-router-dom';

const Nav = () => {
  let token = localStorage.getItem("token");
  const navigate = useNavigate();

  const removeToken = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar 
        position="static" 
        sx={{ 
          background: "linear-gradient(90deg, #2C3E50, #34495E)", 
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)" 
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          
          {/* Left Logo / Brand */}
          <Typography 
            variant="h6" 
            component="div" 
            sx={{ fontWeight: "bold", letterSpacing: 1 }}
          >
            SHOPPING SITE
          </Typography>

          {/* Right Menu */}
          <Box sx={{ display: "flex", gap: 2 }}>
            {!token && (
              <Link to="/login" style={{ textDecoration: "none" }}>
                <Button 
                  variant="outlined" 
                  sx={{ 
                    color: "white", 
                    borderColor: "white",
                    "&:hover": { backgroundColor: "white", color: "#2C3E50" }
                  }}
                >
                  Login
                </Button>
              </Link>
            )}

            {token && (
              <>
                <Link to="/" style={{ textDecoration: "none" }}>
                  <Button 
                    sx={{ 
                      color: "white",
                      "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" }
                    }}
                  >
                    Home
                  </Button>
                </Link>

                <Link to="/add" style={{ textDecoration: "none" }}>
                  <Button 
                    sx={{ 
                      color: "white",
                      "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" }
                    }}
                  >
                    Add Product
                  </Button>
                </Link>

                <Button 
                  variant="contained" 
                  color="error" 
                  onClick={removeToken}
                  sx={{ borderRadius: "20px", px: 3 }}
                >
                  Logout
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Nav;