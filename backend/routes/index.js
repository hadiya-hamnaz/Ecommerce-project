const express = require('express');
const productRoutes = require('./productRoute');
const userRoutes = require('./userRoutes');


const router = express.Router();

router.use('/user',userRoutes)
router.use('/product',productRoutes)


module.exports = router;