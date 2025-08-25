import mongoose from 'mongoose';

const url ="mongodb://localhost:27017/AvajSeva";

mongoose.connect(url);

console.log("Database connected successfully");