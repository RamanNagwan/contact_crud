import mongoose from "mongoose";

const schema =new mongoose.Schema({
    first_name : {
        type: String
    },
    last_name:{
        type:String
    }, 
    email : {
        type:String
    },
    phone : {
        type:String
    },
    address:{
        type:String
    },
    createdAt :{
        type:Date,
        default:Date.now
    }
});

export const User = mongoose.model('User',schema);
