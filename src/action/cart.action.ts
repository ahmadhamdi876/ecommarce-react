"use server";
import { getMyToken } from "@/utilities";


export async function addToCart(productId: string) {
  try{
    const token = await getMyToken();

if (!token) {
  throw new Error("please login first....")
}
 
  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
    method: "POST",
    headers: {
      token: token as string,
      "content-type": "application/json",
    },
    body: JSON.stringify({ productId: productId }),
  });
  const data =await res.json();
  return data
  }catch(err){
return err
  }
}






export async function getLogeedUserCart() {
 const token = await getMyToken();

if (!token) {
  throw new Error("inValid Add TO wishlist....")
}
 
  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
    method: "GET",
    headers: {
      token: token as string,
      "content-type": "application/json",
    } 
    
  });
  const data =await res.json();
  return data
}







///
export async function updateProducts(productId:string ,count: number) {
 const token = await getMyToken();

if (!token) {
  throw new Error("inValid update....")
}
 
  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${productId}`, {
    method: "PUT",
    headers: {
      token: token as string,
      "content-type": "application/json",
    } ,
    body: JSON.stringify({count : count})
    
  });
  const data =await res.json();
  return data
}





export async function DeleteUserCart(productId:string) {
 const token = await getMyToken();

if (!token) {
  throw new Error("inValid update....")
}
 
  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${productId}`, {
    method: "DELETE",
    headers: {
      token: token as string,
      "content-type": "application/json",
    } 
     
  });
  const data =await res.json();
  return data
}







export async function ClearAllUserCart() {
 const token = await getMyToken();

if (!token) {
  throw new Error("inValid update....")
}
 
  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
    method: "DELETE",
    headers: {
      token: token as string,
      "content-type": "application/json",
    } 
     
  });
  const data =await res.json();
  return data
}
