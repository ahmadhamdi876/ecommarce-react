
"use client"

import { Swiper, SwiperSlide } from 'swiper/react';
 import { Navigation, Pagination} from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Slider ({space=0 , slide=1 ,list, height}:{space? : number ,slide?:number ,list: string[] ,height:number})  {
  return (
  <div className={`relative w-full min-w-0 overflow-hidden ${height}`}>
    <Swiper
          modules={[Navigation, Pagination]}

      spaceBetween={space}
      slidesPerView={slide}
      navigation
            pagination={{ clickable: true ,renderBullet(index,className){
     return `<span class=" ${className} w-4! h-4! "></span>`;
            }
         }}

      className="h-full w-full"
    >
      {list.map((src) => (
        <SwiperSlide key={src}>
          <img src={src} alt={src} className="h-full w-full object-cover" />
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
);
};