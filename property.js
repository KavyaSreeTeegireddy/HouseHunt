const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: String,
  location: String,
  rent: Number,
  bedrooms: Number,
  image: String,
  description: String,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isBooked: { type: Boolean, default: false }
});

module.exports = mongoose.model('Property', propertySchema);
