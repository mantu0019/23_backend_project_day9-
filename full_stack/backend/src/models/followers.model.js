const mongoose = require("mongoose");

const followSchema = new mongoose.Schema({
  follower: {
    type: String,
  },
  followee: {
    type: String,
  },
  status: {
    type: String,
    default: "pending",
    enum: {
      values: ["pending","accept","reject"],
      message: "status can olny be pending ,accept or reject",
    },
  },

 

},{timestamps:true});

followSchema.index({follower:1,followee:1},{unique:true})

 const followModel = mongoose.model("follows",followSchema)

 module.exports = followModel