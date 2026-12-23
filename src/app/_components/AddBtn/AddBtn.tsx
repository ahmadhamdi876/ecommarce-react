
"use client"
import { addToCart } from '@/action/cart.action';
import { Button } from '@/components/ui/button'
import { toast } from '@/components/ui/toast';
import { useContext } from 'react';
 import { cartContext } from "@/context/cartContext";


export default function AddBtn({classas , word, id} :{classas :string , word: string ,id:string}) {
 const { numbeOfCartItems,setnumber} =useContext(cartContext)
 
 
 

async function addProduct(){
 
 const res=await addToCart(id)
 console.log(res);
 
 if (res.status ==="success") {
 toast.add({
  title:"Added Success",
  description:res.message,
      type: "success",

 })
setnumber(numbeOfCartItems  +1)
 }else{
toast.add({
    title:"error to Add",
  description:res.message,
      type: "error",
})
 }
   


}


  return <>
  
     <Button onClick={(e)=>{ e.preventDefault(); addProduct()} }  className={classas}>{word}</Button>
  
  </>
     
   
}
 