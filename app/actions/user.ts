"use server"

import { prisma } from "../lib/prisma";
export async function signup(email : string, password: string){
    try{
        prisma.user.create({
            data :{
                username : email,
                password : password
            }
        })
        return true
    }catch(e){
        return false
    }
}