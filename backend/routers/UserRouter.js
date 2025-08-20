const express = require('express');

const router = express.Router();

//add
router.post('/add', (req , res) =>{
    res.send('response from the router')
});
//if here given post then in thunder first select the option post then write localhost:5000/user/add then it will run 

//getall
router.get('/getall', (req , res) =>{
    res.send('response from the router for getall')
});
//given get so thunder first select the option get then write ex.localhost:5000/user/getall then it will run

//getbyid
router.get('/getbyid', (req , res) =>{
    res.send('response from the router for getbyid')
});

//delete
router.get('/delete', (req , res) =>{
    res.send('response from the router for delete')
});

//update
router.get('/update', (req , res) =>{
    res.send('response from the router for update')
});

module.exports = router;