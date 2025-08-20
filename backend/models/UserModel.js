// const mongoose = require('../connection');
//upar jo diya hai ussse pura mongoose hum use kr rskte hai if want mongosse me se uske kuch component bas use krne hai to 
const {Schema,model} = require('../connection');
//from mongoose schema we are using model (component) only not the whole mongoose 

//const to }); is a structure
//make a variable
const mySchema = new Schema({
    name:String,
    //email me used {} isse jitni man utni validation de skte hai like given require,unique
    // required:true mtlb client ke side se email hona is important uske bina save ni hoga and unique:true means ye email dubara ni dal skte
    email:{type:String,require:true,unique:true},
    password:{type:String,require:true},
    //date time is ued in very model which we have given as createdAt
    //Date.now means current date
    createdAt:{type:Date,default:Date.now}
});

//model('users',mySchema); this is collection in this users is the name of the collection
module.exports=model('users',mySchema);
//ab ye model export ho gaya aur ab kisi bhi file me iska use kr skte hai
//otherthen file we use json whether from client to server it should be in json and if from server to client also it should be in json
//but in get request we are sending in string but in upper line we have to send in json it is because there is a exception in 
//get that string me data bhej skte hai so basically json ke alawa string me bhej skte hai
//json can be used with any languaage learn more bout json from chatgpt
