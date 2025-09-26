const mongoose=require("mongoose")
const bookSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true,
    },
    description:{
        type:String,
        required:true,
        trim:true
    },
    authorName:{
        type:String,
        required:true,
        trim:true,
    },
    price:{
        type:Number,
        required:true,
        trim:true,
    },
    genre:{
        type:String,
        required:true,
        trim:true
    },
    publishedYear:{
        type:String,
        required:true,
        trim:true
    },
    rating:{
        type:Number,
        min:0,
        max:5,
        default:0,
    },
    embedding: {
        type:[Number], // AI embeddings
        default:[],
    },
},{timestamps:true})
module.exports=mongoose.model("books",bookSchema)