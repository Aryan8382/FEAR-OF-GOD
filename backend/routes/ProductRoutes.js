const express = require('express');
const router = express.Router();

const {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  getSingleProduct   // 👈 add karo
} = require('../controllers/ProductControllers');

router.get('/', getProducts);
router.get('/:id', getSingleProduct);  // 👈 add karo
router.post('/', addProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;