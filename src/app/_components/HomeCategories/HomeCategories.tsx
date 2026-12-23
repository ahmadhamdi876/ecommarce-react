import React from 'react'
import { Category } from './../../../api/types/product.type';
import { getAllCategroy } from '@/api/services/routemisr.service';

export default async function HomeCategories() {

  
const allCategroy=await getAllCategroy()

  return  (
    <>
 <div>
  <h1 className="text-4xl my-4 font-bold w-[90%] mx-auto border-s-8 border-[green] ps-2 ">
    Shop By
<span className="text-green-500"> Category</span>
  </h1>

 <div className='flex flex-wrap p-5 '>
    {allCategroy?.map((categroy)=> <div className='w-full md:w-1/2 p-4 lg:w-1/4 xl:w-1/6' key={categroy._id}>
<div className='p-4 flex flex-col gap-3 items-center shadow hover:shadow-2xl transition-all'>
    <img src={categroy.image} alt={categroy.name} className='size-20 rounded-full'/>
    <h2>{categroy.name} </h2>
</div>


</div>)}
 </div>



 </div>
  
  
  </>
  )

}
