import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { JSX, ReactNode } from "react";

export default function AuthLayout({ children }: Readonly<{ children: ReactNode }>): JSX.Element {
  return (
    <div
      className="min-h-screen flex flex-col bg-bg"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 80% 50% at 50% -5%, rgba(245,165,36,0.07), transparent)",
      }}
    >
      <header className="flex items-center justify-between px-8 py-6">
        <Link href="/" className="text-lg font-bold tracking-tight text-fg">
          wrivo<span className="text-accent">.</span>
        </Link>
        <Link href="/" className="w-btn">
          <ArrowLeft size={14} />
          Zurück zur Startseite
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 pb-20">
        {children}
      </main>
    </div>
  );
}
