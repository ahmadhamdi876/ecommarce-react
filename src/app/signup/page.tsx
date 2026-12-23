"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
   FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@base-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
 import { useForm, Controller } from "react-hook-form";
import {
  FaEnvelope,
  FaFacebookF,
  FaGoogle,
  FaLock,
  FaPhone,
   
  FaStar,
  FaUser,
} from "react-icons/fa";
import { FaShieldHalved, FaTruckFast } from "react-icons/fa6";
import {schema, schemaType} from "../../schemas/auth.schema"
import { signup } from "@/action/auth.action";
 import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
   
export default  function page() {
const router =   useRouter()


  const form = useForm <schemaType>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      rePassword: "", 
    },
  resolver: zodResolver(schema)
  });

  const { register, handleSubmit, control } = form;

 async function mySubmit(data : schemaType  ) {
  console.log(data);
  
 const isRegister= await signup(data)

 if (isRegister?.ok) {
  toast.add({
        title: "You registered successfully!",
      description: "Welcome to FreshCart.",
      type: "success",
  })
///// navigate
 

setTimeout(()=> {
router.push("/signin")

}, 3000)

 }else{
     toast.add({
      title: "Registration Failed",
      description: "We can't register your account now.",
      type: "error",
    });
 }
 }
  return (
    <>
      <section className="min-h-screen bg-white  flex items-center justify-center px-4 py-8 sm:px-8 lg:px-12">
        <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left Side */}

          <div className="w-full max-w-xl mx-auto">
            {/* Welcome */}

            <div className="mb-8 text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 leading-tight">
                Welcome to <span className="text-green-600">FreshCart</span>
              </h1>

              <p className="mt-4 text-gray-500 text-sm sm:text-base leading-7">
                Join thousands of happy customers who enjoy fresh groceries
                delivered right to their doorstep.
              </p>
            </div>

            {/* Features */}

            <div className="space-y-5 mb-8">
              {/* Feature 1 */}

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 bg-green-50 rounded-xl flex items-center justify-center">
                  <FaStar className="text-green-600 text-xl" />
                </div>

                <div>
                  <h3 className="font-bold text-gray-800 text-base">
                    Premium Quality
                  </h3>

                  <p className="text-gray-500 text-sm mt-1 leading-6">
                    Premium quality products sourced from trusted suppliers.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 bg-green-50 rounded-xl flex items-center justify-center">
                  <FaTruckFast className="text-green-600 text-xl" />
                </div>

                <div>
                  <h3 className="font-bold text-gray-800 text-base">
                    Fast Delivery
                  </h3>

                  <p className="text-gray-500 text-sm mt-1 leading-6">
                    Same day delivery available in most areas.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 bg-green-50 rounded-xl flex items-center justify-center">
                  <FaShieldHalved className="text-green-600 text-xl" />
                </div>

                <div>
                  <h3 className="font-bold text-gray-800 text-base">
                    Secure Shopping
                  </h3>

                  <p className="text-gray-500 text-sm mt-1 leading-6">
                    Your data and payments are completely secure.
                  </p>
                </div>
              </div>
            </div>

            {/* Customer Review */}

            <div className="bg-green-50 border border-green-100 rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-3 mt-5">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                  alt="Sara"
                  className="w-12 h-12 rounded-full object-cover"
                />

                <div>
                  <h4 className="font-bold text-gray-800 text-sm">Sara</h4>

                  <div className="flex items-center gap-1 mt-1 text-yellow-400 text-sm">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar key={star} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-sm sm:text-base leading-7">
                FreshCart has transformed my shopping experience. The quality of
                the products is outstanding, and delivery is always on time.
                Highly recommended!
              </p>
            </div>
          </div>

          {/* Right Side - Sign Up Form */}

          <div className="w-full max-w-130 mx-auto bg-white p-5 sm:p-8 lg:p-10 rounded-2xl shadow-sm">
            {/* Logo & Heading */}

            <div className="text-center mb-7">
              <h2 className="text-3xl font-extrabold tracking-tight">
                <span className="text-green-600">Fresh</span>
                <span className="text-gray-800">Cart</span>
              </h2>

              <h3 className="mt-5 text-2xl font-bold text-gray-800">
                Create Your Account
              </h3>

              <p className="mt-2 text-sm sm:text-base text-gray-500">
                Start your fresh journey with us today
              </p>
            </div>

            {/* Social Buttons */}

            <div className="space-y-3">
              <button
                type="button"
                className="w-full h-12 border border-gray-200 rounded-xl flex items-center justify-center gap-3 text-gray-700 hover:bg-gray-50 transition shadow-sm"
              >
                <FaGoogle className="text-red-500 text-lg" />

                <span className="text-sm sm:text-base">
                  Create account with Google
                </span>
              </button>

              <button
                type="button"
                className="w-full h-12 border border-gray-200 rounded-xl flex items-center justify-center gap-3 text-gray-700 hover:bg-gray-50 transition shadow-sm"
              >
                <FaFacebookF className="text-blue-600 text-lg" />

                <span className="text-sm sm:text-base">
                  Create account with Facebook
                </span>
              </button>
            </div>

            {/* Divider */}

            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-gray-200" />

              <span className="text-xs text-gray-500 whitespace-nowrap">
                OR REGISTER WITH EMAIL
              </span>

              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <form onSubmit={handleSubmit(mySubmit)}>
              {/* Form Inputs */}

              <div className="space-y-4">
                {/* Name */}

                <div>
                  <div className="relative">
                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <Controller
                      name="name"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel
                            htmlFor={"nameInput"}
                            className="block text-sm font-medium text-gray-700 mb-2"
                          >
                            Full Name
                          </FieldLabel>
                          <Input
                            {...field}
                            type="text"
                            id={"nameInput"}
                            aria-invalid={fieldState.invalid}
                            placeholder="Enter your Name"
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

                {/* Confirm Password */}

                <div>
                  <div className="relative">
                    <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <Controller
                      name="rePassword"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel
                            htmlFor={"rePassInput"}
                            className="block text-sm font-medium text-gray-700 mb-2"
                          >
                            rePassword
                          </FieldLabel>
                          <Input
                            {...field}
                            type="password"
                            id={"rePassInput"}
                            aria-invalid={fieldState.invalid}
                            placeholder="Enter your rePassword"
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

                {/* Phone Number */}

                <div>
                  <div className="relative">
                    <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <Controller
                      name="phone"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel
                            htmlFor={"phoneInput"}
                            className="block text-sm font-medium text-gray-700 mb-2"
                          >
                            
                            Phone Number
                          </FieldLabel>
                          <Input
                            {...field}
                            type="tel"
                            id={"phoneInput"}
                            aria-invalid={fieldState.invalid}
                            placeholder="Enter your Phone"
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
                Create My Account
              </Button>
            </form>

            {/* Sign In Link */}

            <p className="text-center text-sm text-gray-500 mt-6">
              Already have an account?
              <Link
                href="/signin"
                className="text-green-600 font-semibold ml-1 hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
