import { ProductType } from '@/api/types/product.type'
 
import { FaBolt, FaRegStar, FaShoppingCart, FaStar } from 'react-icons/fa'
import { FiHeart, FiMinus, FiPlus, FiShare2 } from 'react-icons/fi'
  ;

import { Suspense } from "react";
import Image from 'next/image';
import { getSingleProduct } from '@/api/services/routemisr.service';
import AddBtn from '@/app/_components/AddBtn/AddBtn';
 
 
export default function Page(props: { params:  Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="p-6"></div>}>
      <ProductContent params={props.params} />
    </Suspense>
  );
}

async function ProductContent(props: { params:  Promise<{ id: string }> }) {
  const { id } = await props.params;
console.log(id);

  

  const product  = await getSingleProduct(id);
 
 
 

 

 
   
  return<>
     <section className="mx-auto w-full max-w-350 px-3 py-4  sm:px-4 sm:py-6">
      <div className="grid grid-cols-1 gap-4   lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] lg:gap-8">
        {/* ===== Gallery ===== */}
        <div className="min-w-0 rounded-2xl border   border-gray-200 bg-white p-3 shadow-sm sm:p-4">
          <div className="relative mx-auto aspect-3/4 w-full max-w-md overflow-hidden bg-gray-200 lg:max-w-none">
            <Image
              src={product?.imageCover}
              alt={product?.title}
              fill
              sizes="(min-width: 1024px) 25vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                 
            <div className="relative h-24 w-20 shrink-0 rounded-sm border-[3px] border-blue-600 sm:h-28 sm:w-24" >
              
              <img src={product?.images[0]} alt={product?.title}   sizes="96px" className="object-cover" />
              </div>
            <div className="relative h-24 w-20 shrink-0 rounded-sm border-[3px] border-blue-600 sm:h-28 sm:w-24" >
              
              <img src={product?.images[1]} alt={product?.title}   sizes="96px" className="object-cover" />
              </div>
            <div className="relative h-24 w-20 shrink-0 rounded-sm border-[3px] border-blue-600 sm:h-28 sm:w-24" >
              
              <img src={product?.images[2]} alt={product?.title}   sizes="96px" className="object-cover" />
              </div>
            <div className="relative h-24 w-20 shrink-0 rounded-sm border-[3px] border-blue-600 sm:h-28 sm:w-24" >
              
              <img src={product?.images[3]} alt={product?.title}   sizes="96px" className="object-cover" />
              </div>
            </div>
          
          </div>
       

        {/* ===== Details ===== */}
        <div className="min-w-0 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700 sm:text-sm">
            {product?.subcategory[0].name}
            </span>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 sm:text-sm">
              {product?.brand.name}
            </span>
          </div>

          {/* Title */}
          <h1 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">Woman Shawl</h1>

          {/* Rating */}
          <div className="mt-3 flex items-center gap-2">
            <div className="flex items-center gap-0.5 text-lg text-yellow-400">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaRegStar />
            </div>
            <span className="text-sm text-gray-600">{product?.ratingsAverage}</span>
            <span className="text-sm text-gray-600 px-3">{product?.ratingsQuantity} reviews</span>
          </div>

          {/* Price */}
         <div>
 {product?.priceAfterDiscount? <>
 (
  <span className="mt-4 text-2xl font-bold text-green-500   mx-4 sm:text-3xl">{product?.priceAfterDiscount} EGP</span>
    <span className="mt-4 text-2xl font-bold  text-gray-900 line-through sm:text-xl">{product?.price} EGP</span>
 )
 
 </>:<span className="mt-4 text-2xl font-bold text-green-500 sm:text-3xl">{product?.price} EGP</span>  }
         </div>
          

          {/* Stock */}
          <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-sm font-medium text-green-700">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            In Stock
          </span>

          <hr className="my-5 border-gray-100" />

          {/* Description */}
          <p className="text-sm text-gray-600 sm:text-base">
 {product?.description}
           </p>

          {/* Quantity */}
          <div className="mt-6">
            <p className="text-sm text-gray-800">Quantity</p>
            <div className="mt-2 flex items-center gap-4">
              <div className="flex h-12 w-40 items-center justify-between rounded-lg border-2 border-gray-200 px-4 text-gray-800 sm:w-44">
                <FiMinus className="text-lg text-gray-400" />
                <span className="text-base">1</span>
                <FiPlus className="text-lg" />
              </div>
              <span className="text-sm text-gray-500">220 available</span>
            </div>
          </div>

          {/* Total */}
          <div className="mt-6 flex items-center justify-between rounded-lg bg-gray-50 px-4 py-5 sm:px-5">
            <span className="text-sm text-gray-700 sm:text-base">Total Price:</span>
            <span className="text-lg font-bold text-green-600 sm:text-xl">{product?.price} EGP</span>
          </div>

          {/* Buttons */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
           <span className='flex h-12 items-center justify-center  gap-2 rounded-lg bg-green-600 text-sm font-medium text-white shadow-lg shadow-green-600/30 sm:text-base cursor-pointer'>
                             <FaShoppingCart />
                           <AddBtn id={id} classas='bg-green-600 hover:bg-green-600 cursor-pointer' word="Add to cart" />
                           </span>
            <span className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg bg-gray-900 text-sm font-medium text-white sm:text-base">
              <FaBolt />
              Buy Now
            </span>
          </div>

          <div className="mt-3 flex items-center gap-3">
            <span className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg border-2 border-gray-200 bg-white text-sm text-gray-800 sm:text-base">
              <FiHeart />
              Add to Wishlist
            </span>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border-2 border-gray-200 bg-white text-gray-800">
              <FiShare2 className="text-lg" />
            </span>
          </div>
        </div>
      </div>
 
    </section>
  </>
}
