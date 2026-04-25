import type { JSX, ReactNode } from "react";
import { Sidebar } from "@/components/layouts/sidebar";

export default function DashboardLayout({ children }: Readonly<{ children: ReactNode }>): JSX.Element {
  return (
    <div className="flex h-screen bg-bg overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">{children}</div>
    </div>
  );
}
