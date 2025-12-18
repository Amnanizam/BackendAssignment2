import {Request,Response, NextFunction} from 'express';

interface appError{
    meesage?:string;
    status?:number;

}

const error=(err:appError,req:Request,res:Response)=>{
console.error("Error:" + err.meesage)
 res.status(err.status||500).json({
    success:false,
    message:err.meesage || "something went wrong!"

 })
};
export default error;