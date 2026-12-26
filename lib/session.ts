import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
const secret=()=>process.env.SESSION_SECRET || "";
export function sign(exp: string) { return createHmac("sha256",secret()).update(exp).digest("hex"); }
export function valid(token: string | undefined) {
 if(!token || secret().length<32) return false;
 const [exp,sig,...extra]=token.split(".");
 if(extra.length || !/^\d+$/.test(exp||"") || !/^[a-f0-9]{64}$/.test(sig||"") || Number(exp)<Date.now()) return false;
 return timingSafeEqual(Buffer.from(sig),Buffer.from(sign(exp)));
}
export async function authenticated() { return valid((await cookies()).get("nexus_session")?.value); }
export function issue() { const exp=String(Date.now()+8*60*60*1000); return exp+"."+sign(exp); }
export function configured() { return !!process.env.DEMO_PASSWORD && secret().length>=32; }
