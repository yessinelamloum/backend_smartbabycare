// models/Seservation.js 
const mongoose = require("mongoose"); 
 
const serviceSchema = new mongoose.Schema({ 
  name:String, 
  description:String, 
 basePrice:Number,
 category:String,
 
}, { timestamps: true }); 
 
module.exports = mongoose.model("Service", serviceSchema); 