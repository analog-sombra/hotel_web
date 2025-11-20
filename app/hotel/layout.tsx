import HotelSidebar from "@/components/layout/hotel-sidebar";
import { ReactNode } from "react";

export default function HotelLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <HotelSidebar />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
