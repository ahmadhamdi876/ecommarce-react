 "use client"
import{createContext, useEffect, useState ,ReactNode} from "react"
import { getLogeedUserCart } from '@/action/cart.action';
 import { productObject } from "@/types/cart";


export const cartContext =createContext({numbeOfCartItems:0 ,setnumber(num:number){}})

export function CartContextProvider({children}:{children :ReactNode}){
const [numbeOfCartItems, setnumber] = useState(0)

async function getUserCart(){
 try{
        const res =await  getLogeedUserCart()

    let sum=0 ;
res.data.products.forEach((product :productObject)=> {
sum+= product.count
}) 
setnumber(sum)
 }catch(err :unknown) {
 
 }
}

useEffect(()=> {
 getUserCart()
},[])
return <cartContext.Provider value={{numbeOfCartItems,setnumber}}>

{children}
</cartContext.Provider>
}