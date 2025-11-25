import { prisma } from "@/app/lib/prisma";
import { NextRequest } from "next/server";

export function GET(){
    return Response.json({
        email :"saudarsh@gmail.com",
        name : "saudarsh"
    })
}
export async function POST(req : NextRequest ){
    const body = await req.json()
    try{
        await prisma.user.create({
        data : {
            username : body.username,
            password : body.password
        }
    })
    return Response.json({
            body
        })
    }catch(err){
        console.log(err)
        return Response.json({
            message : "internal server error"
        },{
            status : 500
        })
    }

}