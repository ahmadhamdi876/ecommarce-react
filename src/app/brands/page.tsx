

import { getAllBrands } from '@/api/services/routemisr.service'
 import Link from 'next/link';
 import { FaArrowRight } from 'react-icons/fa';
 export default async function Brands() {



const brands=await  getAllBrands()
console.log(brands);

 
  return  <>
  <section className="w-full px-4 sm:px-6 lg:px-8 py-8">

      <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4 lg:gap-5">

        {/* Brand Card */}
         

     {brands.map((brand :brandType)=>
    <Link href= {`/brands/${brand._id}`} key={brand._id}>
         <div     className="group w-full bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">

          {/* Brand Image */}
          <div className="w-full aspect-square p-4 flex items-center justify-center">
            <img
              src= {brand.image}
              alt={brand.name}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Brand Info */}
          <div className="flex flex-col items-center gap-2 pb-5 px-2">

            <h3 className="text-purple-600 text-base font-bold text-center">
              {
                brand.name
              }
            </h3>

            <span
              
              className="flex items-center gap-2 text-purple-600 text-sm hover:text-purple-800 transition-colors"
            >
              View Products
              <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
            </span>

          </div>

        </div>
    
    
    </Link>
    )}

      </div>

    </section>
  
  
   
  
  </>
}
