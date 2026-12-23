import { getSingleBrand } from "@/api/services/routemisr.service";
import { ProductType } from "@/api/types/product.type";
import AddBtn from "@/app/_components/AddBtn/AddBtn";
import { productObject } from "@/types/cart";
import Link from "next/link";
import React from "react";
import { FaBoxOpen, FaFilter, FaStar, FaTag, FaTimes } from "react-icons/fa";
import { AiFillAndroid } from "react-icons/ai";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function PromptDetails({ params }: Props) {
  const { id } = await params;

  console.log("Prompt ID:", id);

  const brand = await getSingleBrand(id);
  console.log(brand);

  return (
    <>
      <section className="w-full bg-gradient-to-r from-green-600 via-green-500 to-emerald-400 text-white">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-7 lg:px-10 py-10 sm:py-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-3 text-sm sm:text-base mb-7">
            <Link href="/">
              {" "}
              <span className="text-green-100">Home</span>
            </Link>

            <span className="text-green-200">/</span>

            <Link href="/brands" className="font-semibold text-white">
              brands
            </Link>
            <span className="text-green-200">/</span>
            <span className="font-semibold text-white"></span>
          </div>

          {/* Header Content */}
          <div className="flex items-center gap-4 sm:gap-5">
            {/* Icon */}
            <div className="w-16 h-16 sm:w-[66px] sm:h-[66px] shrink-0 flex items-center justify-center rounded-2xl bg-white/20 border border-white/10 shadow-lg">
              <FaBoxOpen className="" />
            </div>

            {/* Title & Description */}
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                {/* {brand.name} */}
              </h1>

              <p className="mt-1.5 text-sm sm:text-base text-green-50">
                {/* shop { brand.name} product */}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f9fafb] px-4 py-5 md:px-6">
        {/* Active Filters */}
        <div className="mb-7 flex flex-wrap items-center gap-3 text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <FaFilter className="text-gray-500" />
            <span>Active Filters:</span>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5 text-purple-700">
            <FaTag className="text-xs" />
            <span>Brands</span>
            <FaTimes className="cursor-pointer" />
          </div>

          <button className="text-gray-500 underline transition hover:text-green-600">
            Clear all
          </button>
        </div>

        {/* Brands Count */}
        <p className="mb-6 text-sm font-medium text-gray-700">
          Showing {brand.length} brands
        </p>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {brand.length ==0 ? <>
          <div className="flex  items-center justify-center gap-3 rounded-lg border border-gray-200 bg-white p-6 text-center">
            NOT FOUND
            <AiFillAndroid className="text-3xl text-red-500" />
          </div>
          </> :<>
          
            {brand.map((brand) => (
          <div
            key={brand._id}
            className="group overflow-hidden rounded-lg border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >

            {/* Brand Image */}
            <div className="flex h-48 items-center justify-center overflow-hidden bg-white p-6">

              <img
                src={brand.imageCover}
                alt={brand.brand.name}
                className="h-full w-full object-contain transition duration-500 group-hover:scale-110"
              />

            </div>

            {/* Brand Details */}
            <div className="border-t border-gray-100 p-4 text-center">
<span className='d-block text-'>{brand.category.name} </span>
              <p
               className="text-base font-semibold text-gray-800 transition group-hover:text-green-600 line-clamp-2">
                {brand.title}
              </p>
 <div className="flex justify-between">

  <p className="m-3 flex text-green-500 text-xl font-bold">{brand.price} </p>
<AddBtn id={brand?.id} classas="size-10 rounded-full bg-green-700 text-4xl text-white cursor-pointer" word='+'/>
            </div>
 </div>

          </div>
        ))}
          
          </> }
        </div>
      </section>
    </>
  );
}
