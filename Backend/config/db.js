import mongoose from 'mongoose'

const connectDB = async()=>{
    await mongoose.connect('mongodb://127.0.0.1:27017/mernAuth');
    console.log("DB connected");
};

export default connectDB;