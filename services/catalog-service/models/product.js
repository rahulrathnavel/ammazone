'use strict';

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    productId:        { type: String, required: true, unique: true },
    name:             { type: String, required: true },
    category:         { type: String, required: true, index: true },
    price:            { type: Number, required: true },
    rating:           { type: Number, default: 0 },
    reviewsCount:     { type: Number, default: 0 },
    stock:            { type: Number, default: 0 },
    featured:         { type: Boolean, default: false },
    colors:           { type: [String], default: [] },
    sizes:            { type: [String], default: [] },
    image:            { type: String },
    description:      { type: String }
  },
  { timestamps: true }
);

// Virtual for discounted price calculation
productSchema.virtual('discountedPrice').get(function() {
  if (this.price && typeof this.price === 'number') {
    const discount = this.getDiscount();
    return this.price - (this.price * discount / 100);
  }
  return this.price;
});

// Method to calculate discount percentage
productSchema.methods.getDiscount = function() {
  // For now, returning a fixed 10% discount
  // In a real application, this would likely come from a promotion system
  return 10;
};

// Ensure virtual fields are serialized
productSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Product', productSchema);