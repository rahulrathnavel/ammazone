'use strict';

const Product = require('../models/product');

async function getProducts(req, res, next) {
  try {
    const products = await Product.find({}).lean();
    
    // Ensure we're working with valid product objects
    if (!products) {
      return res.status(500).json({ error: 'Failed to fetch products' });
    }
    
    // Process products to safely handle price calculations
    const processedProducts = products.map(product => {
      if (product.price && typeof product.price === 'number') {
        // Clone product object to avoid mutation
        const productClone = {...product};
        
        // Add discounted price using our new model method
        if (typeof productClone.getDiscount === 'function') {
          const discount = productClone.getDiscount();
          productClone.discountedPrice = productClone.price - (productClone.price * discount / 100);
        }
        
        return productClone;
      }
      return product;
    });
    
    res.json(processedProducts);
  } catch (error) {
    console.error('Error fetching products:', error);
    next(error);
  }
}

module.exports = { getProducts };