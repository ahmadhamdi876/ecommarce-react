import { ProductType } from '@/api/types/product.type'
 
import { FaStar } from 'react-icons/fa'
import AddBtn from '../AddBtn/AddBtn'

export default function ProductCard({ product }: { product:ProductType }) {
  return <>
  <div key={product?.id}  >
  <div className='border rounded-lg p-3'>
    <img src={product?.imageCover} alt={product?.title} className="w-full"/>
  
    <h2 className='line-clamp-1'>{product?.title} </h2>
    <h3 className='line-clamp-1'>{product?.description} </h3>
    <div className='flex items-center gap-2'>
      <FaStar className="text-yellow-500"/>
      <FaStar className="text-yellow-500"/>
      <FaStar className="text-yellow-500"/>
      <FaStar className="text-yellow-500"/>
      <FaStar className="text-yellow-500"/>
      {product?.ratingsAverage}
      {`(${product?.ratingsQuantity})`}reviews
    </div>
    <div className='price flex justify-between py-2'>
      {product?.priceAfterDiscount ?  <>
     <div>  <span className='text-green-400 font-bold text-lg'>{product.priceAfterDiscount} EGP </span>
      <span className='text-sm text-slate-600 font-bold line-through'>{product.price}EGP </span></div>
      </> :product?.price}
    <AddBtn id={product?.id} classas="size-10 rounded-full bg-green-700 text-4xl text-white cursor-pointer" word='+'/>
    </div>
  </div>
  
  
  </div>
  
  
  </>
   
  
}
