const express = require('express');
const router = express.Router();
const productCotroller=require('../controller/productController');
// this line redirect to productController
router.get('/',productCotroller.getProduct);

router.get('/:id',productCotroller.getProductId);


router.post('/',productCotroller.postProduct);

module.exports = router;
