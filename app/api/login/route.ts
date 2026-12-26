import { NextResponse } from "next/server";
import { configured, issue } from "@/lib/session";
export async function POST(req: Request) {
 if(!configured()) return NextResponse.json({error:"Demo login is not configured."},{status:503});
 const body=await req.json().catch(()=>null);
 if(typeof body?.password!=="string" || body.password!==process.env.DEMO_PASSWORD) return NextResponse.json({error:"Incorrect password."},{status:401});
 const res=NextResponse.json({ok:true});
 res.cookies.set("nexus_session",issue(),{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:28800});
 return res;
}
