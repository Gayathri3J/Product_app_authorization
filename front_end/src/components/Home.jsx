import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../axiosinteceptor';

import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Grid,
  Box,
} from '@mui/material';

const ProductCard = () => {
  const [products, setProducts] = useState([]);
  let token = localStorage.getItem("token");
  const navigate = useNavigate();

  // ✅ Fetch products
  useEffect(() => {
    axiosInstance
      .get("http://localhost:5000/products")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.log("Error fetching products:", err);
      });
  }, []);

  // ✅ Delete product
  const deleteProduct = (id) => {
    axiosInstance.delete(`http://localhost:5000/products/delete/${id}`)
      .then(() => {
        setProducts((prevProducts) => prevProducts.filter(p => p._id !== id));
      })
      .catch((err) => {
        console.error("Error deleting product:", err);
      });
  };

  // ✅ Navigate to update page
  const updateProduct = (product) => {
    navigate('/add', { state: { product } });
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography 
        variant="h4" 
        align="center" 
        fontWeight="bold" 
        gutterBottom
      >
        Products
      </Typography>

<Grid container spacing={3} justifyContent="center">
  {products.map((product, index) => (
    <Grid item key={index} xs={12} sm={6} md={4} lg={4}>
      <Card
        sx={{
          height: "100%",
          borderRadius: 3,
          boxShadow: 5,
          transition: "transform 0.3s, box-shadow 0.3s",
          "&:hover": {
            transform: "translateY(-8px)",
            boxShadow: 10,
          },
          display: "flex",
          flexDirection: "column",
          width: 300,        // ✅ Fixed width (card won’t stretch)
          margin: "auto",    // ✅ Centers card inside grid cell
        }}
      >
        <CardMedia
          component="img"
          height="200"
          image={product.imageurl}
          alt={product.title}
          sx={{ borderTopLeftRadius: 12, borderTopRightRadius: 12 }}
        />

        <CardContent sx={{ flexGrow: 1 }}>
          <Typography variant="h6" fontWeight="600" gutterBottom>
            {product.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {product.description}
          </Typography>
          <Typography
            variant="body2"
            fontWeight="bold"
            color={product.status === "Available" ? "success.main" : "error.main"}
          >
            {product.status}
          </Typography>
        </CardContent>

        {token && (
          <CardActions sx={{ justifyContent: "space-between", p: 2 }}>
            <Button
              variant="contained"
              color="primary"
              size="small"
              onClick={() => updateProduct(product)}
            >
              Edit
            </Button>
            <Button
              variant="contained"
              color="error"
              size="small"
              onClick={() => deleteProduct(product._id)}
            >
              Delete
            </Button>
          </CardActions>
        )}
      </Card>
    </Grid>
  ))}
</Grid>

    </Box>
  );
};

export default ProductCard;
