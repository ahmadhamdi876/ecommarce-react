import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
 import {jwtDecode} from "jwt-decode"
export const authOptions :NextAuthOptions ={
    providers:[
        Credentials({
            name :"myLogin",
            credentials :{
                email:{label : "email" ,type:"email" ,placeholder:"Enter your email"},
                password:{label : "password" ,type:"password" ,placeholder:"Enter your password"}
            },
            async authorize(credentials,req){
                    try{
const res=await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`,{
  method:"POST",
  body:JSON.stringify( {
    email:credentials?.email ,
    password:credentials?.password
  }),
  headers:{"content-type" :"application/json"}
});

const result= await res.json()

if (!res.ok) {
    throw new Error (result.message || "invalid login")
}
const jwt :{id:string}= jwtDecode(result.token)
 
 return {
    id:jwt.id,
 name :result.user.name ,
 email :result.user.email ,
    accessToken:result.token
 }


 
 }catch(err){ 
    console.log("error");
 throw new Error ( (err as Error).message )
    
 }    
            }
        })
    ],
    callbacks: {
  async jwt({ token, user }) {
    if (user) {
      token.routeToken = user.accessToken;
      token.id = user.id;
    }

    return token;
  },

  async session({ session, token }) {
    session.id = token.id;
    return session;
  }
},

pages: {
  signIn: "/signin"
}
//     callbacks:{
//         jwt(params) {
//  if (params.user) {
//     params.token.routeToken=params.user.accessToken
// params.token.id=params.user.id
//  }
//             return params.token
//         },
//         session({session,token}){
                  
//              session.id=token.id
//          return session    
//         }
//     },
//     pages:{
//         signIn:"/signin"
//     }
}