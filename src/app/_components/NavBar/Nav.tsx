 
"use client";

import { Button } from "@/components/ui/button";
import { cartContext } from "@/context/cartContext";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useContext, useState } from "react";


import {
  FiShoppingCart,
  FiHeart,
  FiUser,
  FiSearch,
  FiHeadphones,
  FiChevronDown,
  FiMenu,
  FiX,
} from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

const { numbeOfCartItems,setnumber} =useContext(cartContext)


const {status}=useSession()



function handleLogOut(){
  signOut({redirect:true , callbackUrl:"/signin"})
}



  return (
    <header className="w-full border-b border-gray-100 bg-white">

      {/* Main Navbar */}
      <nav className="mx-auto flex h-[75px] max-w-[1600px] items-center gap-5 px-4 sm:px-6">

        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <FiShoppingCart className="text-[32px] text-green-600" />

          <span className="text-[25px] font-bold tracking-tight text-[#253746] sm:text-[27px]">
            FreshCart
          </span>
        </Link>

        {/* Desktop Search */}
        <div className="relative hidden flex-1 xl:block">
          <input
            type="text"
            placeholder="Search for products, brands and more..."
            className="h-[46px] w-full rounded-full border border-gray-200 bg-white pl-5 pr-14 text-sm text-gray-700 outline-none transition focus:border-green-500"
          />

          <button className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-green-600 text-white transition hover:bg-green-700">
            <FiSearch size={20} />
          </button>
        </div>

        {/* Desktop Links */}
        <div className="hidden shrink-0 items-center gap-6 xl:flex">

          <Link href="/" className="text-base font-medium text-[#253746] transition hover:text-green-600">
            Home
          </Link>

          <Link href="/shop" className="text-base font-medium text-[#253746] transition hover:text-green-600">
            Shop
          </Link>

          <Link href="/categories" className="flex items-center gap-1 text-base font-medium text-[#253746] transition hover:text-green-600">
            Categories
            <FiChevronDown size={16} />
          </Link>

          <Link href="/brands" className="text-base font-medium text-[#253746] transition hover:text-green-600">
            Brands
          </Link>

        </div>

        {/* Support */}
        <div className="hidden shrink-0 items-center gap-2 xl:flex">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600">
            <FiHeadphones size={21} />
          </div>

          <div className="leading-tight">
            <p className="text-xs text-gray-400">Support</p>
            <p className="text-xs font-semibold text-[#253746]">
              24/7 Help
            </p>
          </div>

        </div>

        {/* Wishlist */}
        <Link
          href="/wishlist"
          className="hidden shrink-0 text-gray-500 transition hover:text-green-600 xl:block"
        >
          <FiHeart size={24} strokeWidth={1.8} />
        </Link>

        {/* Cart */}
        <Link
          href="/cart"
          className="relative hidden shrink-0 text-gray-500 transition hover:text-green-600 xl:block"
        >
          <FiShoppingCart size={25} strokeWidth={1.8} />
 { numbeOfCartItems !== 0 &&  
          <span className="absolute -right-3 -top-2 flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-green-600 px-1 text-[11px] font-bold text-white">
           { numbeOfCartItems}
          </span>}
        </Link>

 

    {status=== "unauthenticated" ? <>
    
          <Link
          href="/signin"
          className="ml-auto flex h-10 shrink-0 items-center gap-2 rounded-full bg-green-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700 xl:ml-0"
        >
          <FiUser size={17} />
          <span>Sign In</span>
        </Link>
    
    </>: <Button onClick={handleLogOut} className="rounded-xl bg-red-500">  Logout</Button> }
        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-[#253746] transition hover:bg-gray-50 xl:hidden"
        >
          {isOpen ? (
            <FiX size={24} />
          ) : (
            <FiMenu size={24} />
          )}
        </button>

      </nav>

      {/* Responsive Menu */}
      {isOpen && (
        <div className="border-t border-gray-100 bg-white px-5 py-5 shadow-lg xl:hidden">

          {/* Search */}
          <div className="relative mb-5">
            <input
              type="text"
              placeholder="Search for products, brands and more..."
              className="h-12 w-full rounded-full border border-gray-200 pl-5 pr-12 text-sm outline-none transition focus:border-green-500"
            />

            <button className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-green-600 text-white hover:bg-green-700">
              <FiSearch size={20} />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col gap-1">

            <Link
              href="/"
              className="rounded-lg px-4 py-3 font-medium text-[#253746] transition hover:bg-green-50 hover:text-green-600"
            >
              Home
            </Link>

            <Link
              href="/shop"
              className="rounded-lg px-4 py-3 font-medium text-[#253746] transition hover:bg-green-50 hover:text-green-600"
            >
              Shop
            </Link>

            <Link
              href="/categories"
              className="flex items-center justify-between rounded-lg px-4 py-3 font-medium text-[#253746] transition hover:bg-green-50 hover:text-green-600"
            >
              Categories
              <FiChevronDown size={18} />
            </Link>

            <Link
              href="/brands"
              className="rounded-lg px-4 py-3 font-medium text-[#253746] transition hover:bg-green-50 hover:text-green-600"
            >
              Brands
            </Link>

          </div>

          {/* Divider */}
          <div className="my-4 border-t border-gray-100" />

          {/* Support */}
          <div className="flex items-center gap-3 rounded-lg px-4 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600">
              <FiHeadphones size={21} />
            </div>

            <div>
              <p className="text-sm text-gray-400">Support</p>
              <p className="text-sm font-semibold text-[#253746]">
                24/7 Help
              </p>
            </div>
          </div>

          {/* Wishlist & Cart */}
          <div className="mt-3 grid grid-cols-2 gap-3">

       
<Link
  href="/wishlist"
  className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-3 text-sm font-medium text-[#253746] transition hover:border-green-500 hover:text-green-600"
>
  <FiHeart size={19} />
  Wishlist
</Link>

<Link
  href="/cart"
  className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-3 text-sm font-medium text-[#253746] transition hover:border-green-500 hover:text-green-600"
>
  <FiShoppingCart size={19} />
  Cart
  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-green-600 px-1 text-xs text-white">
    3
  </span>
</Link>


          </div>

        </div>
      )}

    

    </header>
  );
}
