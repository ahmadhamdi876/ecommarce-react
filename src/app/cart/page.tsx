"use client";
import { getLogeedUserCart, updateProducts ,DeleteUserCart ,ClearAllUserCart} from "@/action/cart.action";
import { toast } from "@/components/ui/toast";
import React, { useEffect, useState } from "react";
import {
  FaShoppingCart,
  FaTrash,
  FaPlus,
  FaMinus,
  FaUser,
  FaArrowLeft,
} from "react-icons/fa";
import { FaSpinner } from "react-icons/fa";
 import { BeatLoader } from "react-spinners"
import { VscWorkspaceUnknown } from "react-icons/vsc";
import { dataCart } from "@/types/cart";
import { useContext } from 'react';
 import { cartContext } from "@/context/cartContext";
import { Link } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function page() {
  const [Products, setProducts] = useState <null |  dataCart > (null);
  const [Disable, setDisable] = useState(false);
  const [Looding, setLooding] = useState(false);
const [CurrntId, setCurrntId] = useState<null | string>(null)
 const { numbeOfCartItems,setnumber} =useContext(cartContext)
  
  

  async function getUserCart() {
    const res = await getLogeedUserCart();
    if (res.status === "success") {
      setProducts(res.data);
  
    }
  }

  async function updateProduct(id: string, count: number,sign:string) {
    setCurrntId(id)
   
    setDisable(true);
    setLooding(true);
    const res = await updateProducts(id, count);
    if (res.status === "success") {
      toast.add({ title: res.message, type: "success" });
      setProducts(res.data);
      setDisable(false);
      setLooding(false);
      if(sign ==="+"){

         setnumber(numbeOfCartItems  +1)
      }else{
              setnumber(numbeOfCartItems  -1)

      }

    } else {
      toast.add({ title: res.message, type: "error" });
      setDisable(false);
      setLooding(false);
    }
  }



  async function deleteCart(id:string,count:number){
   const res= await DeleteUserCart(id)
   console.log(res);
   
 if(res.status==="success" ){
   toast.add({ title: res.message, type: "success" });
 setProducts(res.data)
       setnumber(numbeOfCartItems  -count)

 }else{
      toast.add({ title: res.message, type: "error" });
 }

  }

  async function clearAllProduct(){
   const res= await  ClearAllUserCart()
    console.log(res);
    if(res.status==="success" ){
      setProducts(res.data)
            setnumber(0)

   toast.add({ title: res.message, type: "success" });
 
 }else{
      toast.add({ title: res.message, type: "error" });
 }
 

  }





  useEffect(() => {
    getUserCart();
  }, []);



  if(!Products){
return  <div className="flex justify-center items-center h-screen "> <BeatLoader className="" color="#36d7b7" /></div>;
  }
  return (
    <>
   {  Products?.products.length >0 ?( <section className="w-full min-h-screen bg-slate-50 py-4 text-gray-900">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-5 text-sm text-slate-500">
          <span>Home</span>
          <span>/</span>
          <span className="text-gray-900">Shopping Cart</span>
        </div>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-green-600 text-white text-2xl">
            <FaShoppingCart />
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold">Shopping Cart</h1>
        </div>

        <p className="mt-2 mb-8 text-gray-500">
          You have{" "}
          <span className="font-bold text-green-600">
            {Products?.products.length} items
          </span>{" "}
          in your cart
        </p>

        {/* Cart Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_0.96fr] gap-8 items-start">
          {/* Products Section */}
          <div>
            {/* Product Card */}

            {Products?.products.map((products) => (
              <div key={products.product.id}>
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-5 p-5 bg-white border border-gray-200 rounded-2xl shadow-sm mx-5">
                  {/* Product Image */}
                  <div className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 flex items-center justify-center p-3 bg-slate-50 border border-gray-100 rounded-xl">
                    <img
                      src={products.product.imageCover}
                      alt={products.product.title}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0 self-stretch">
                    <h3 className="text-lg font-bold mb-2">
                      {products.product.title}
                    </h3>

                    <span className="inline-block px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs">
                      {products.product.title}
                    </span>

                    <p className="mt-4 mb-4 text-lg font-bold text-green-600">
                      {products.price} EGP
                    </p>

                    {/* Quantity */}
                    <div className="flex items-center gap-3 w-fit p-1 border border-gray-200 rounded-xl">
                      <button
                        disabled={Disable}
                        onClick={() =>
                          updateProduct(products.product.id, products.count - 1,"-")
                        }
                        className="w-9 h-9 flex items-center justify-center rounded-lg bg-white text-gray-600 hover:bg-gray-100 disabled:bg-slate-700 disabled:cursor-not-allowed"
                      >
                        <FaMinus className="text-xs" />
                      </button>
                      {Looding && products.product.id ===CurrntId ? (<FaSpinner className="animate-spin" />):<>
                      <span className="min-w-5 text-center font-bold">
                        {products.count}
                      </span>
                      </>}
                       

                      <button
                        disabled={Disable}
                        onClick={() =>
                          updateProduct(products.product.id, products.count + 1,"+")
                        }
                        className="w-9 h-9 flex items-center justify-center rounded-lg bg-green-600 text-white hover:bg-green-700 disabled:bg-slate-700 disabled:cursor-not-allowed"
                      >
                        <FaPlus className="text-xs" />
                      </button>
                    </div>
                  </div>

                  {/* Total & Delete */}
                  <div className="flex items-center gap-4 self-end sm:self-end ml-auto">
                    <div className="text-right">
                      <span className="block text-xs text-gray-400 mb-1">
                        Total
                      </span>

                      <div className="flex items-baseline gap-1">
                        <strong className="text-xl font-bold">
                          {products.count * products.price}
                        </strong>
                        <span className="text-sm text-gray-400">EGP</span>
                      </div>
                    </div>

                    <button onClick={() => {deleteCart(CurrntId,products.count)}}  className="w-10 h-10 flex items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer">
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Cart Actions */}
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
              <a
                href="/products"
                className="flex items-center gap-2 text-sm text-green-600 hover:text-green-700"
              >
                <FaArrowLeft />
                Continue Shopping
              </a>

              <button onClick={()=> clearAllProduct()} className="flex items-center gap-2 text-sm text-gray-400 hover:text-red-500">
                <FaTrash />
                Clear all items
              </button>
            </div>
          </div>
          {/* Order Summary */}
          <aside className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
            {/* Summary Header */}
            <div className="bg-gray-900 px-5 py-6 text-white">
              <h3 className="text-lg font-bold">Order Summary</h3>
            </div>

            {/* Summary Content */}
            <div className="p-5">
              {/* Subtotal */}
              <div className="flex items-center justify-between gap-3 mb-5 text-gray-500">
                <span>Subtotal ( {Products?.products.length}items)</span>
                <strong className="text-gray-700 font-semibold whitespace-nowrap">
                  {Products?.totalCartPrice} EGP
                </strong>
              </div>

              {/* Shipping */}
              <div className="flex items-center justify-between gap-3 mb-5 text-gray-500">
                <span>Shipping</span>
                <strong className="text-green-600 font-semibold text-sm text-right">
                  Calculated at checkout
                </strong>
              </div>

              <div className="border-t border-gray-200 my-5" />

              {/* Total */}
              <div className="flex items-center justify-between gap-3 mb-8">
                <strong className="text-gray-700 text-lg">
                  Estimated Total
                </strong>

                <strong className="text-green-600 text-lg whitespace-nowrap">
                  {Products?.totalCartPrice} EGP
                </strong>
              </div>

              {/* Checkout Button */}
             <Link href={`/checkout`} className="  w-full h-13 flex items-center justify-center gap-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold transition-colors">
             
              <button className="   ">
 check out
             </button>
             </Link>

              {/* Signup */}
              <p className="text-center text-xs text-gray-400 mt-3">
                Don't have an account?
                <a
                  href="/signup"
                  className="ml-1 text-green-600 font-semibold hover:underline"
                >
                  Sign up
                </a>
              </p>

              <div className="border-t border-gray-100 my-5" />

              {/* Benefits */}
              <ul className="space-y-2 text-sm text-gray-500">
                <li>✓ Your cart items will be saved</li>
                <li>✓ Track your orders easily</li>
                <li>✓ Access exclusive member deals</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>):<div className="flex justify-center items-center bg-red-200 p-5 text-xl font-bold h-screen"><VscWorkspaceUnknown className="size-2xl"/>
 NO DATA TO SHOW....</div> }
    </>
  );
}
