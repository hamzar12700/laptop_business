import express from 'express'
import { DeleteProduct, PostProduct, ProductData, UpdateProduct } from '../controller/ProductController.js';
import upload from '../utils/multer.js';


let ProductRouter= express.Router();


ProductRouter.post('/',upload , PostProduct);
ProductRouter.delete('/:id',DeleteProduct);
ProductRouter.get('/',ProductData);
ProductRouter.put('/:id', UpdateProduct);

export default ProductRouter