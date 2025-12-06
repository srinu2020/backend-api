import mongoose from "mongoose"
const studentSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    grade:{
        type:String,
        required:true
    },
    course:{
        type:String,
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
    

})

export const Student=mongoose.model("Student",studentSchema)