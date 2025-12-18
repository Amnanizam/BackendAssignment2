import {Router} from 'express';
import {getAllProducts,getByID} from "../controllers/products-controller"

const route=Router();
route.get('/products',getAllProducts);
route.get('/product/:id',getByID);

export default route;