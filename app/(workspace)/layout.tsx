import { redirect } from "next/navigation";
import { authenticated } from "@/lib/session";
import Shell from "@/components/Shell";
export default async function Layout({children}:{children:React.ReactNode}){if(!await authenticated())redirect("/login");return <Shell>{children}</Shell>}
