const express = require('express');

const router = express.Router();

// Add a new router
router.get('/add', (req , res) =>{
    res.send('response from the product router')
});

// Get all products
router.get('/getall', (req , res) =>{
    res.send('response from the product router for getall')
});

// Get product by id
router.get('/getbyid', (req , res) =>{
    res.send('response from the product router for getbyid')
});

// delete a product
router.get('/delete', (req , res) =>{
    res.send('response from the product router for delete')
});

// update a product
router.get('/update', (req , res) =>{
    res.send('response from the product router for update')
});

module.exports = router;