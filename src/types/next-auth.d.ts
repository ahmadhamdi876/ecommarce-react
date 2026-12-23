import NextAuth  from "next-auth"
declare module "next-auth" {
    interface User{
id:string;
name:string;
email:string;
accessToken:string;

    }
 interface session{
    user :{
name:string,
email:string,
id:string
    },
    expires:string,
    id:string
 }
}

declare module "next-auth/jwt" {
 interface jwt{
 routeToken:string,
 id:string
   
 }
}

