//.................................................................lecture 2
//mongoose is a framwork of mongodb jo main main instruction dega 
//install mongoose in the terminal= npm i mongoose and to check it is install go on package.json comes mongoose with version
//now import mongoose(shortcut of import is = req)
const mongoose = require('mongoose');

// here put your password which you have set on mongodb and after net/ put the name in small 
//letter without space as database name (mydb1100) 
const url= 'mongodb+srv://sana_khan:abc12345@cluster0.fvh8noi.mongodb.net/mydb1100?retryWrites=true&w=majority&appName=Cluster0'

//now connect url
//asynchronous function=ye apne bad wale ko pehle run krta hai aur apne connection bad me krta hai
//asynchronous function return promise object 
mongoose.connect(url)
//connect to mongodb , return a promise so you use .then for success and .catch for errorr
//type thenc (shortcut) comes .then se lekr }); this is promise reslove method
//then catch mere se koe ek sirf chlega aur ye sirf asunchronous me he chlta hai
.then((result) => {
    //then me jo code likhenege wo successful hone pe chlega 
    console.log('database connected');
    //console.log(result);=isse bhut bada result aa jaega jo url ka uska sara information
    //which we dont use but sometimes in big projects it is used
    
}).catch((err) => {
    //catch me jo code likhenege wo error hone pe chlega 
    console.log(err);  
});
//these console will run immediately before database connects because .connect() is asynchronous
console.log('task 1');
console.log('task 2');
//run the code by writing node connection.js in terminal
//comes task 1 , task 2 before database connected and then database connected which means pehle console run kraya
//fir then run hua (as we know asynchronous apne bad ko pehle chalta hai then console chlta hai)
module.exports=mongoose;
//by exporting we are going to use mongoose and then connection is use in UserModel.js