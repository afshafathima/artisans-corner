const mongoose = require('mongoose');

const storeSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    logo: { type: String },
    description: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Store', storeSchema);
