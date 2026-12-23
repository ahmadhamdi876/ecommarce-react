 
 import  {getAllProduct} from "../../../api/services/routemisr.service" 
import ProductCard from '../ProductCard/ProductCard';
import Link from 'next/link';
 


 
 
export default async function FeaturdProducts() {

 const products =await getAllProduct()

  return <>
 <div className='w-[90%] mx-auto my-8 flex flex-wrap'>
{products?.map((product)=>   
  <Link href={`/productdetails/${product.id}`} key={product.id} className='p-2 w-full lg:w-1/4 xl:w-1/5'>
   <ProductCard   product={product} />
 </Link>
)}



 </div>
  </>
} 
