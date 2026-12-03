import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = { title: "BananaCare", description: "Banana farm monitoring and farmer assistance system" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><header className="topbar"><Link className="brand" href="/"><span>◒</span> BananaCare</Link><nav><Link href="/">Home</Link><Link href="/auth">Sign in</Link></nav></header>{children}<footer>BananaCare · Banana Farm Monitoring and Farmer Assistance Information System</footer></body></html>;
}
