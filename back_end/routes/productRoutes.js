const express = require('express');
const router = express.Router();
const products = require('../model/productData');

router.use(express.urlencoded({ extended: true }));
router.use(express.json()); // for JSON requests

// Get all products
router.get('/', async (req, res) => {
  try {
    const data = await products.find();
    res.status(200).send(data);
  } catch (error) {
    res.status(400).send("Data not found");
  }
});

// Add new product
router.post('/add', async (req, res) => {
  try {
    const post = req.body;
    const data=await products(post).save();
    res.status(200).send({ message: "Product added", product: data });
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to add product");
  }
});

// Update product
router.put('/edit/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const post = req.body;
    const data = await products.findByIdAndUpdate(id, post, { new: true });
    res.status(200).send({ message: "Product updated", product: data });
  } catch (error) {
    console.error(error);
    res.status(400).send("Failed to update");
  }
});

// Delete product
router.delete('/delete/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await products.findByIdAndDelete(id);
    res.status(200).send({ message: "Product deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to delete");
  }
});

module.exports = router;
