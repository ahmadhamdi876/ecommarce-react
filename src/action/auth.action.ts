"use server"

import { schemaType,LoginSchemaType } from "@/schemas/auth.schema";
import { cookies } from "next/headers";

export async  function signup(data:schemaType ){
     try{
const res=await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signup`,{
  method:"POST",
  body:JSON.stringify(data),
  headers:{"content-type" :"application/json"}
});

const result= await res.json()

 return {
  ok: res.ok,
  massage: result.message
 }


 


 
 }catch(err){ }    
  }



  
export async  function signin(data:LoginSchemaType ){
  
  }


  
