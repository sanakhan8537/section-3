//'req' command
const express = require('express');
const app =  express();
const UserRouter = require('./routers/UserRouter');
const ProductRouter = require('./routers/ProductRouter');

//using the productRouter
app.use('/product',ProductRouter);

const port = 5000;
//loaclhost:5000 request in thunder 

//middleware for user
app.use('/user', UserRouter);
//this for userrouter 
//localhost:5000/user/add or whatever from userrouter.js in thunder 

// endpoint
app.get('/add',(req , res) => {
    res.send('response from add')
});

//getall
app.get('/getall',(req , res) => {
    res.send('response from getall')
});

//delete
app.get('/delete',(req , res) => {
    res.send('response from delete')
});

//starting the server
app.listen(port, () => {
    console.log("express server started");
});
//........................................................................lecture 1
//create a folder inside mern name backend 
// enter npm i express in the terminal comes all the files
//to run the code we need to install client thunder
//npm i nodemon is used to run client thunder
//then run the code or backend is run by npm run dev
//make a file in routers name productrouters.js same as userrouter.js
//.........................................................................lecture 2
//in mongodb website we need to create account so go in mongodb website and sign in(i directly created from google)
//Database= ia an organised collection of data(ex in a library books are 
// orgsanized so it is easy to use for find same database is collection of organized data)
//and go in databse access and create a database 
//and then go in networl access delete the current ip address and add new ip address there comes
//an option of use access from anywhere click on it and your database is ready 
//then go on cluster then there on connection and copy the url (3. url)there and paste in 
//connection.js const url=''
//Types of DBMS=Relational/structured database(in the form of table) and 
// Document/oriented database(in form of documents)
//...........craete a new file connection.js jaha pe hum sara connection 
// ka kaam krenge waha pe backend ka connection krenge sara
//.......................................................................lecture 3
//jab bhi hum kahi click krte hai ya search krte hai to wo request bhejte hai jo backend me jata hai
// Request methods=GET(only to read data,directly clicking on link or searching is GET or data showing in url,data in get goes in text form),
// POST(jab hme data ko dikhana ni hai we use POST(data hidden (ex.pasword)),data go in body form)
// ,PUT(to put data),DELETE(to delete data) (in userrouter add and getall example written in commnt out form)
//all given in thunder tool which i have install in vscode
//creating models=for every data there is a model alag alag.............................lecture 3(in backend make=models folder)
//in models there are two things=structure(schema) and collection(only give collection name and it will automatically crete collections)