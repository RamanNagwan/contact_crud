import mongoose from "mongoose";
import paginate from "mongoose-paginate-v2";

const contactSchema =new mongoose.Schema({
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

contactSchema.plugin(paginate);
export const User = mongoose.model('User',contactSchema);
