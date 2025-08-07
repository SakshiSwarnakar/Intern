import express from 'express';
import {
  createProduct,
  getAllProducts,
  getProductById,
  
} from '../controller/productcontroller.js';

const router = express.Router();

// Product routes
router.get('/products', getAllProducts);
router.post('/product', createProduct);
router.get('/:id', getProductById);

export default router;