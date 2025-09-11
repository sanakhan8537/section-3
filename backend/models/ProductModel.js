const {Schema,model} = require('../connection');
const mySchema = new Schema({
    name:String,
    description:{type:String,require:true},
    brand:{type:String,require:true},
    price:{type:Number,require:true},
    image:{type:String,require:true},
    category:{type:String,require:true},
    createdAt:{type:Date,default:Date.now}
});
module.exports=model('products',mySchema);
