"use client"

 import { FaEnvelope, FaFacebookF, FaGoogle, FaLock, FaUser } from 'react-icons/fa'
import { FiEye, FiLock, FiMail } from 'react-icons/fi'
import img1 from "../../assets/images/2e5810ff3e-e750761ebcd4ae5907db.png"
import Image from 'next/image'
import Link from 'next/link'
import { Button } from "@/components/ui/button";
import {
  Field,
   FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@base-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";
 
 import { useForm, Controller } from "react-hook-form";
 
import { FaShieldHalved, FaTruckFast } from "react-icons/fa6";
  import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
import { LoginSchema ,LoginSchemaType} from '@/schemas/auth.schema'
import { signin } from '@/action/auth.action'
import { signIn } from 'next-auth/react'



export default function login() {

const router =   useRouter()


  const form = useForm <LoginSchemaType>({
    defaultValues: {
       email: "",
       password: "",
     },
  resolver: zodResolver(LoginSchema)
  });

  const { register, handleSubmit, control } = form;

 async function mySubmit(data :  LoginSchemaType  ) {
  console.log(data);
  
  const res =await signIn("credentials" ,{...data ,redirect: false,callbackUrl:"/"})
 
 
 if ( res?.ok) {
  toast.add({
        title: "You logged in successfully!",
      description: "Welcome to FreshCart.",
      type: "success",
  })
///// navigate
 

setTimeout(()=> {
router.push("/")

}, 3000)

 }else{
     toast.add({
      title: "Logged Failed",
      description: "We can't Login your account now.",
      type: "error",
    });
 }
}



    
  return <>
  
     <section className="min-h-screen bg-white flex items-center justify-center px-4 py-8 sm:px-8 lg:px-12">

      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

        {/* Left Side - Illustration */}

        <div className="flex flex-col items-center text-center">

          <div className="relative w-full max-w-150 h-55 sm:h-75 lg:h-95 rounded-2xl overflow-hidden shadow-md">

            <Image
              src={img1}
              alt="FreshCart Shopping"
              fill
              priority
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />

          </div>

          <div className="mt-6 max-w-xl">

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 leading-tight">
              FreshCart - Your One-Stop Shop for Fresh Products
            </h1>

            <p className="mt-4 text-gray-500 text-sm sm:text-base leading-relaxed">
              Join thousands of happy customers who trust FreshCart
              for their daily grocery needs
            </p>

          </div>

        </div>


        {/* Right Side - Login Form */}

        <div className="w-full max-w-130 mx-auto bg-white p-5 sm:p-8 lg:p-10 rounded-2xl shadow-sm">

          {/* Logo */}

          <div className="text-center mb-7">

            <h2 className="text-3xl font-extrabold tracking-tight">
              <span className="text-green-600">Fresh</span>
              <span className="text-gray-800">Cart</span>
            </h2>

            <h3 className="mt-5 text-2xl font-bold text-gray-800">
              Welcome Back!
            </h3>

            <p className="mt-2 text-sm sm:text-base text-gray-500">
              Sign in to continue your fresh shopping experience
            </p>

          </div>


          {/* Social Login */}

          <div className="space-y-3">

            <button
              type="button"
              className="w-full h-12 border border-gray-200 rounded-xl flex items-center justify-center gap-3 text-gray-700 hover:bg-gray-50 transition shadow-sm"
            >
              <FaGoogle className="text-red-500 text-lg" />
              <span className="text-sm sm:text-base">
                Continue with Google
              </span>
            </button>

            <button
              type="button"
              className="w-full h-12 border border-gray-200 rounded-xl flex items-center justify-center gap-3 text-gray-700 hover:bg-gray-50 transition shadow-sm"
            >
              <FaFacebookF className="text-blue-600 text-lg" />
              <span className="text-sm sm:text-base">
                Continue with Facebook
              </span>
            </button>

          </div>


          {/* Divider */}

          <div className="flex items-center gap-4 my-7">

            <div className="flex-1 h-px bg-gray-200"></div>

            <span className="text-xs sm:text-sm text-gray-500 whitespace-nowrap">
              OR CONTINUE WITH EMAIL
            </span>

            <div className="flex-1 h-px bg-gray-200"></div>

          </div>


          {/* Email */}

         <form onSubmit={handleSubmit(mySubmit)}>
                      {/* Form Inputs */}
        
                      <div className="space-y-4">
                       
        
                        {/* Email */}
        
                        <div>
                          <div className="relative">
                            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                            <Controller
                              name="email"
                              control={control}
                              render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                  <FieldLabel
                                    htmlFor={"emailInput"}
                                    className="block text-sm font-medium text-gray-700 mb-2"
                                  >
                                    Email Address
                                  </FieldLabel>
                                  <Input
                                    {...field}
                                    type="email"
                                    id={"emailInput"}
                                    aria-invalid={fieldState.invalid}
                                    placeholder="Enter your email"
                                    autoComplete="off"
                                    className="w-full h-12 pl-11 pr-4 border border-gray-200 rounded-xl outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition text-sm"
                                  />
        
                                  {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                  )}
                                </Field>
                              )}
                            />
                          </div>
                        </div>
        
                        {/* Password */}
        
                        <div>
                          <div className="relative">
                            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        
                            <Controller
                              name="password"
                              control={control}
                              render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                  <FieldLabel
                                    htmlFor={"passwordInput"}
                                    className="block text-sm font-medium text-gray-700 mb-2"
                                  >
                                    password
                                  </FieldLabel>
                                  <Input
                                    {...field}
                                    type="password"
                                    id={"passwordInput"}
                                    aria-invalid={fieldState.invalid}
                                    placeholder="Enter your password"
                                    autoComplete="off"
                                    className="w-full h-12 pl-11 pr-4 border border-gray-200 rounded-xl outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition text-sm"
                                  />
        
                                  {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                  )}
                                </Field>
                              )}
                            />
                          </div>
                        </div>
        
                   
        
         
                       
                      </div>
        
                      {/* Terms & Conditions */}
        
                      <div className="flex items-start gap-2 mt-5">
                        <input
                          type="checkbox"
                          id="terms"
                          className="w-4 h-4 mt-1 shrink-0 accent-green-600 cursor-pointer"
                        />
        
                        <label
                          htmlFor="terms"
                          className="text-sm text-gray-600 leading-6 cursor-pointer"
                        >
                          I agree to the{" "}
                          <a
                            href="#"
                            className="text-green-600 font-semibold hover:underline"
                          >
                            Terms of Service
                          </a>{" "}
                          and{" "}
                          <a
                            href="#"
                            className="text-green-600 font-semibold hover:underline"
                          >
                            Privacy Policy
                          </a>
                        </label>
                      </div>
        
                      {/* Create Account Button */}
        
                      <Button
                        type="submit"
                        className="w-full h-13 mt-6 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition duration-300 shadow-sm"
                      >
                        Sign In
                      </Button>
                    </form>


          {/* Register */}

          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account?
            <Link
              href="/signup"
              className="text-green-600 font-semibold ml-1 hover:underline"
            >
              Create Account
            </Link>
          </p>

        </div>

      </div>

    </section>
  
  
    </>
    
 
}
