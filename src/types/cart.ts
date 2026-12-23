import { ProductType } from "@/api/types/product.type"

export interface dataCart{
    cartOwner:string,
    createdAt:string,
    products: productObject[],
    totalCartPrice:number,
    updatedAt:string,
    __v:number,
    _id:string



}
export interface productObject{
    count: number, 
    price:number,
    _id:string,
    products:ProductType
}