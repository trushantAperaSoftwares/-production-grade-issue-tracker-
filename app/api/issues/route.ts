import { create } from "domain";
import { NextRequest, NextResponse } from "next/server";

import {z} from 'zod'

const createIssueSchema  = z.object({
    title : z.string().min(1).max(255),
    descreption: z.string().min(1)
})

export async function POST(request: NextRequest){
   const body = await request.json()
   const validation = createIssueSchema.safeParse(body)
   if(!validation.success){
    return NextResponse.json(validation.error,  { status: 400});
    
   }
}