import mongoose from 'mongoose';
import mongooseUniqueValidator from 'mongoose-unique-validator';

const registerSchema = mongoose.Schema({
  _id: Number,

  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    lowercase: true,
  },

  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
  },

  password: {
    type: String,
    required: [true, 'Password is required'],
    trim: true,
    minlength: 6,
    maxlength: 12,
  },

  role: {
    type: String,
    default: 'user',
  },

  status: {
    type: Number,
    
  },

  info: String,
});

// Apply plugin
registerSchema.plugin(mongooseUniqueValidator);

// Model
const registerSchemaModel = mongoose.model('register_collection', registerSchema);

export default registerSchemaModel;
