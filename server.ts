import express, {NextFunction, Request,Response} from 'express';
import logger from './middleware/logger';
import error from './middleware/error';
import productRoutes from './routes/products-routes';


const app=express();
const PORT=3000;
app.use(express.json(),logger);



app.use('/api',productRoutes)

app.listen(PORT,()=>{
    console.log("Server is running at localhost://3000!")
})