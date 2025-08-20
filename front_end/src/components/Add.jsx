import React, { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import axios from 'axios';
import { useNavigate } from "react-router-dom";

const Add = () => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    status: '',
    imageurl: ''
  });

  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function submitform(e) {
    e.preventDefault();

    axios.post('http://localhost:5000/products/add', form)
      .then((res) => {
        console.log('Product added:', res.data);
        alert('Product added successfully!');
        setForm({ title: '', description: '', status: '', imageurl: '' }); // reset
        navigate('/'); // go home
      })
      .catch((err) => {
        console.error(err);
        alert('Failed to add product');
      });
  }

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        width: '100%',
        backgroundColor: '#ffffffff',
      }}
    >
      <Box
        component="form"
        onSubmit={submitform}
        sx={{
          '& > :not(style)': { m: 1, width: '50ch' },
          border: 2,
          borderRadius: 5,
          borderColor: '#a79f9f81',
          padding: 4,
          backgroundColor: '#ffffffff',
          boxShadow: 3,
          width: '450px',
        }}
        noValidate
        autoComplete="off"
      >
        <h2 style={{ textAlign: 'left' }}>Add Product</h2>

        <TextField
          label="Product Name"
          name="title"
          value={form.title}
          onChange={handleChange}
          variant="outlined"
          fullWidth
        />
        <TextField
          label="Product Description"
          name="description"
          value={form.description}
          onChange={handleChange}
          variant="outlined"
          fullWidth
        />
        <TextField
          label="Status"
          name="status"
          value={form.status}
          onChange={handleChange}
          variant="outlined"
          fullWidth
        />
        <TextField
          label="Image URL"
          name="imageurl"
          value={form.imageurl}
          onChange={handleChange}
          variant="outlined"
          type="url"
          fullWidth
        />

        <Stack spacing={2} direction="row" justifyContent="center" marginTop={2}>
          <Button type="submit" variant="contained">Add Product</Button>
        </Stack>
      </Box>
    </div>
  );
};

export default Add;
