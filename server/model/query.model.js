// models/Query.js
import mongoose from "mongoose";
import mongooseUniqueValidator from 'mongoose-unique-validator'

const querySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  queryText: {
    type: String,
    required: true
  },
  response: {
    type: String,
    default: ""
  },
  status: {
    type: String,
    enum: ["pending", "answered", "in-progress"],
    default: "pending"
  }
}, { timestamps: true });

querySchema.plugin(mongooseUniqueValidator);

const querySchemaModel = mongoose.model('query_collection',querySchema);
export default querySchemaModel;