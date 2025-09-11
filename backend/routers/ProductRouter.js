const express = require('express');
const router = express.Router();
const Model=require('../models/ProductModel');

// Add a new router
router.post('/add', (req , res) =>{
    console.log(req.body);
    //remember get doesnt have a body so here it is req.body which is obvious that it will be post 
    new Model(req.body).save()
    .then((result) => {
        res.status(200).json(result);
    }).catch((err) => {
        res.status(500).json(err);
    });
});
    // res.send('response from the product router')

// Get all products
router.get('/getall', (req , res) =>{
    Model.find()
    .then((result) => {
        res.status(200).json(result);
    }).catch((err) => {
        res.status(500).json(err);
    });
});

// Get product by id
router.get('/getbyid/:id',(req,res)=>{
    Model.findById(req.params.id)
    .then((result) => {
        res.status(200).json(result);
    }).catch((err) => {
        res.status(500).json(err);
    });
});

// delete a product
router.get('/deletebyid/:id', (req , res) =>{
   Model.findByIdAndDelete(req.params.id)
   .then((result) => {
    res.status(200).json(result);
   }).catch((err) => {
    res.status(500).json(err);
   });
});

// update a product
router.get('/update/:id', (req , res) =>{
    Model.findByIdAndUpdate(req.params.id)
    .then((result) => {
        res.status(200).json(result);
    }).catch((err) => {
        res.status(500).json(err);
    });
});

module.exports = router;