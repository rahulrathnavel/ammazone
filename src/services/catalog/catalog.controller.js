'use strict';

const { listProducts } = require('./catalog.service');

async function getProducts(req, res, next) {  
  try {
    const products = await listProducts();
    if (!products) {
      return res.status(500).json({ error: 'Failed to fetch products' });
    }
    res.json(products.map(p => p.toJSON()));
  } catch (err) {
    console.error('Catalog list error:', err.message);
    next(err);
  }
}

module.exports = { getProducts };
