const express=require('express');
const Product=require('../models/Product');
const Review = require('../models/Review');
const router = express.Router();//mini instance
const {validateProduct,isLoggedIn,isSeller, isProductAuthor}=require('../middleware');
const {showAllProducts,productForm,createProduct,showProduct,editProductForm,updateProduct,deleteProduct}=require('../controllers/product');
//to show all the products
router.get('/products',showAllProducts)

//to show the add new product form
router.get('/product/new',isLoggedIn,isSeller,productForm)

//to actually add the products
router.post('/products',validateProduct,isLoggedIn,isSeller,createProduct)


//to show a particular product page
router.get('/products/:id',isLoggedIn,showProduct)

//form to edit the product
router.get('/products/:id/edit',isLoggedIn,editProductForm)

//to actuall edit the datA in db
router.patch('/products/:id',validateProduct,isLoggedIn,updateProduct)

//to delete a product 
router.delete('/products/:id',isLoggedIn,isProductAuthor,deleteProduct)


module.exports=router;