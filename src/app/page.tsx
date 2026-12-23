 
import FeaturdProducts from "./_components/FeaturdProducts/FeaturdProducts";
  import img1 from "../assets/images/Shutterstock_1285396324-1.jpg"
 import img2 from "../assets/images/Food_in_supermarket.jpg"
 import img3 from "../assets/images/Supermarket-Jamnagar-Gujarat-India.webp"
 import Slider from './_components/Slider/Slider';
 import { lazy, Suspense } from "react";




const LazyCategroy =lazy(  ()=>  import("./_components/HomeCategories/HomeCategories")     )

export default function Home() {
  return <>
  
 
<Slider height="h-64 sm:h-80 lg:h-[420px]"  list={[img1.src ,img2.src ,img3.src]} />
    


    <Suspense fallback={  <div className="h-75  "></div> } >

          <LazyCategroy/>

    </Suspense>
         <FeaturdProducts />
      
  </>
 
  ;
}
