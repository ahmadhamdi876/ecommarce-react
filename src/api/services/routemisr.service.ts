import { ProductType } from "../types/product.type"
import { Category } from './../types/product.type';
import { cacheLife, cacheTag } from "next/cache";
export async function getAllProduct(): Promise<ProductType[] | undefined> {
    try{
 const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products`,{
  cache:'force-cache'
 })
const data= await res.json()
 return data.data
  }catch(err){

return undefined

    }
}


 export async function getSingleProduct(id : string): Promise<ProductType | undefined> {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/products/${id}`
      );
      if (!res.ok) return undefined;
      const json = await res.json();
      return json.data;
    } catch (err) {
      return undefined;
    }
  }


export   async  function getAllCategroy():Promise<Category[]|undefined>{
          try{
  
              const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories`)
              const data=await res.json()
              return data.data
          }catch(err){
  return undefined
          }
      }






      /////////


export   async  function getAllBrands(){


  "use cache"

  cacheLife("hours");
  cacheTag("brands");
 
          try{
  
              const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands`)
              const data=await res.json()
              return data.data
          }catch(err){
  return undefined
          }
      }



export async function getSingleBrand(id : string){
  try{
   const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?brand=${id}`)
              const data=await res.json()
              return data.data
          }catch(err){
  return undefined
          }
      }
  