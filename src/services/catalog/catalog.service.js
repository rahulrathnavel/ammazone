'use strict';

const Product = require('../models/Product');

async function listProducts() {
  try {
    const products = await Product.find({});
    return products || [];
  } catch (error) {
    console.error('Error fetching products:', error);
    return undefined;
  }
}

module.exports = { listProducts };
