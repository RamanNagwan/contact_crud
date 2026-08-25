import mongoose from "mongoose";


const connection = () => {
    mongoose.connect('mongodb://127.0.0.1:27017/contact')
        .then(() => {
            console.log('database connected');
        }).catch(err => console.error(`MongoDB connection error ${err}`));
};

export default connection