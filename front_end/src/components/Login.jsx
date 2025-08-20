import React from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();
  console.log("Sending form data:", form);

  try {
    const response = await axios.post('http://localhost:5000/users/login', form);

    alert(response.data.message);

    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
      navigate('/');
    }

  } catch (error) {
    console.error('Login error:', error);
    alert("Login failed");
  }
};
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh', // full viewport height
        backgroundColor: '#ffffffff', // optional light background
      }}
    >
      <Box
         component="form"
        sx={{
          '& > :not(style)': { m: 1, width: '25ch' },
          border: 2,
          borderRadius: 5,
          borderColor: '#a79f9f81',
          padding: 4,
          backgroundColor: '#ffffffff',
          boxShadow: 3,
          width: '450px', // fixed width for the form
        }}
        noValidate
        autoComplete="off"
      >
        <TextField
  id="outlined-username"
  label="Username"
  variant="outlined"
  style={{ width: '100%' }}
  name="email"
  value={form.email}
  onChange={e => setForm({ ...form, email: e.target.value })}
/>
<br />
<TextField
  id="outlined-password"
  label="Password"
  variant="outlined"
  type="password"
  style={{ width: '100%' }}
  name="password"
  value={form.password}
  onChange={e => setForm({ ...form, password: e.target.value })}
/>
        <Stack spacing={2} direction="row" justifyContent="center" marginTop={2}>
          <Button variant="contained" style={{ width: '100%' }} onClick={handleLogin} >Login</Button>
        </Stack>
      </Box>
    </div>
  );
};

export default Login;