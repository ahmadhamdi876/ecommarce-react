import React from 'react'
import FeaturdProducts from '../_components/FeaturdProducts/FeaturdProducts'
 import { FaBoxOpen } from "react-icons/fa";
import Link from 'next/link';

export default function page() {
  return  <>
  <section className="w-full bg-gradient-to-r from-green-600 via-green-500 to-emerald-400 text-white">

      <div className="max-w-[1600px] mx-auto px-5 sm:px-7 lg:px-10 py-10 sm:py-12">

        {/* Breadcrumb */}
        <div className="flex items-center gap-3 text-sm sm:text-base mb-7">
          <Link href="/"> <span className="text-green-100">Home</span></Link>

          <span className="text-green-200">/</span>

          <span className="font-semibold text-white">
            All Products
          </span>
        </div>

        {/* Header Content */}
        <div className="flex items-center gap-4 sm:gap-5">

          {/* Icon */}
          <div className="w-16 h-16 sm:w-[66px] sm:h-[66px] shrink-0 flex items-center justify-center rounded-2xl bg-white/20 border border-white/10 shadow-lg">
            <FaBoxOpen className="text-white text-3xl sm:text-4xl" />
          </div>

          {/* Title & Description */}
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              All Products
            </h1>

            <p className="mt-1.5 text-sm sm:text-base text-green-50">
              Explore our complete product collection
            </p>
          </div>

        </div>

      </div>

    </section>
<FeaturdProducts/>
  </>
}
