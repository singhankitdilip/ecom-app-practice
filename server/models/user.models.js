import mongoose, { Schema } from "mongoose";

const CreateUser = new Schema({
    name :{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        select:false,
    },
    isAdmin:{
        type:Boolean,
        default:false
    }
    
}, { timestamps: true });

export default  mongoose.model("User",CreateUser)