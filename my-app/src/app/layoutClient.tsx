"use client";

import { usePathname } from "next/navigation";
import Header from "./Components/Header";
import Footer from "./Components/Footer";

export default function LayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();


  const hideLayout = pathname === "/signin";

  return (
    <>
      {!hideLayout && <Header />}
      <main>{children}</main>
      {!hideLayout && <Footer />}
    </>
  );
}
