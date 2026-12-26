import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata={title:"NexusAI | Analytics workspace",description:"AI-assisted campaign analytics dashboard"};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
