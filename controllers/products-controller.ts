import { Request,Response } from "express";
const products=[
    {
       id:1,
       name:"clothes",
       price:1500,
    },
    {
       id:2,
       name:"shoes",
       price:900
    }
]

type UserType={
    id:number,
    name:string,
    price:number,
}

export function getAllProducts(req:Request,res:Response){
    const resObj={
        message :"data fetched successfully",
        data:products
    }
    res.status(200).json(resObj)
}

export const getByID=(req:Request,res:Response)=>{
    const prodID:number=Number(req.params.id);

    if(!prodID){
        return res.status(404).json({message:"Product ID is required!"})
    }

    const product =products.find((product:{id:number,name:string,price:number})=>
        product.id===prodID);

    if(!product) return res.status(404).json({message:"Product not found!"});
    res.status(200).json({message:"Product found!",data:product})

}