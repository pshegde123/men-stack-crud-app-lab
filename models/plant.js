// models/fruit.js

const mongoose = require('mongoose');

const plantSchema = new mongoose.Schema({
  name: String,
  isNativePlant: Boolean,
});
const Plant = mongoose.model("Plant", plantSchema); // create model
module.exports = Plant; // export model