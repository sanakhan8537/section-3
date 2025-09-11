//'req' command
const express = require('express');
const app =  express();
//app ek express application ka object ban gaya
const UserRouter = require('./routers/UserRouter');
const ProductRouter = require('./routers/ProductRouter');
const cors=require('cors');
const port = 5000;
//loaclhost:5000 request in thunder means tmhara backend server port 5000 pe run hoga 

//ye cors middleware hai
//matlb sirf frontend jo http://localhost:3000 pe chal ra usko allow kr rha agar http://localhost:3000
//hai to allow krega agar koi aur hoga like http://localhost:4000 to block krdega.
app.use(cors({
    origin:['http://localhost:3000']
}))
app.use(express.json());
//isse pata chlega that data is in JSON form and now it will run 
app.use('/user', UserRouter);
//this for userrouter user se request userrouter handle krega
//localhost:5000/user/add or whatever from userrouter.js in thunder 
app.use('/product',ProductRouter);
//jb bhi request aaegi product se to usse product route handle krega 
//using the productRouter

// endpoint
app.get('/add',(req , res) => {
    res.send('response from express')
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
//app.listen() express server ko start karna , port means kis port pe run hoga , ()=>{console...} it is a callback function means
//jab server chal jaye to ek confirmation message dena.
    console.log("express server started");
});
//.....................ctrl+R se direct file khol sakte hai
//......................................(to run frontend or backend) npm run dev(in that particular folder like cd backend 
// then write npm run dev)
//........................................................................lecture 1
//create a folder inside mern name backend 
// enter npm i express in the terminal comes all the files
//to run the code we need to install client thunder
//npx i nodemon is used to run client thunder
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
//.......................................................................lecture 4
//Rest API=Representation state transfer (it has 7 rules in which 6 are mandatory and 1 is optional)
//make a new file in MODEL name ProductModel.js and code whole usermodel.js code into it 
//Databade operation=we send request from client to server and response from server to client for this we use 4 operations

//in thunder client(localhost:5000/user/add) in POST in Body in JSON write name,email,password all in double course as in json and send will get response
//fir usko modify krke bhut sa data (alag alag name email wagera) dal kr send krke store kra skte hai database pe
//to check sara data database me save h ra ki ni we check by (localhost:5000/user/getall) in GET comes all th data

// and in user router not running (2 of them not working)
//agar janna ho aapke databse me data kaha save hota hai to in your accunt in mongodb cluster=>browser collections
//here what is res.status(200) we are using in thenc is status is a set of code har ek response ka ek status code hota hai
//(100-199)=information response 
//(200-299)=successfull response
//(300-399)=redirection message
//(400-499)=client error response
//(500-599)=server error r.
//404 is more used 
// agar stauts(200) nahi lagaya tab bhi by default 200 pe he run krta hai ek he number ka alag alag bhi hota hai you can reserch 
//......................................................lecture 5(in usermodel.js)(in userrouter.js)
//only show those data in database which i want while serching in thunder (data stored in usermodel.js)
//client thunder client tha magar ab frontend ka signup ko client banana hai
//to frontend and backend dono kholenge aur command chalaenge npm run dev ki jisse dono jagah server start ho jae
//..................................lecture(5) in frontend in signup form how to connect frontend and backend line 50 se
//jaise thunder client pe post le re the url de re the request kr rhe the ye sab ab direct signup pe krna line 50 ke bad se 
//..............................................................lecture 6
// CRUD=RUD(read,update and delete) operation in one page in Manage User so create a file in frontend app name manage-user
//........................................lecture 7 is also in manage-user ke page.jsx me and in update-user k page.jsx
//...................................lecture 8 first create a account in cloudinary.com and create a file name upload-image
//in frontend
//..................................lecture 9 in frontend update-user
//..................................lecture 10 in frontend update-user and in userrouter in backend for authentication and authoriztion
//and two new files in router name .env .gitignore
//authentication(in login)means proving your identity and authorization is your identity(in login) is proved and now you are authorirised 
//these all called session manangement
//server ek request lene k bad bhool jata ki humne kuch request ki thi so for that
//jis bande ne login ki hai uski choti si identity bata do either server ka client ko taki jb wo banda fir aae to hme 
//pata rhe so for that we use json web token so basically ye token genrate krk client(browser) ko deta h ki agli koe request
//krega to wo apna token dikhaega fir token verify hoga aur usko data mil jaega aur nahi hota hai to fir login krna pdhta
//ye krne k liye pehle backend pe code likhenge fir thunder client pe check kra lenge fir
//this lecture 10 in userRouter for using json web token kuch code likhne k bad install two packages in new terminal
//name=npm i dotenv jsonwebtoken
//a new file in bacckend name .env and new file in router name gitignore
//...............................lecture 11 in login where we are authenticating (same as signup)
