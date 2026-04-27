import "./globals.css";
import Link from "next/link";
import AuthStatus from "../components/auth-status";

export const metadata = {
  title: "Shadow Empire",
  description: "AI-powered crypto intelligence platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">
        <nav className="border-b border-zinc-800 bg-black text-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-6 py-4">
            <Link href="/dashboard" className="hover:text-zinc-300">
              Dashboard
            </Link>
            <Link href="/watchlists" className="hover:text-zinc-300">
              Watchlists
            </Link>
            <Link href="/wallets" className="hover:text-zinc-300">
              Wallets
            </Link>
            <Link href="/alerts" className="hover:text-zinc-300">
              Alerts
            </Link>
            <Link href="/paper-trading" className="hover:text-zinc-300">
              Paper Trading
            </Link>
            <Link href="/briefings" className="hover:text-zinc-300">
              Briefings
            </Link>

            <AuthStatus />
          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}