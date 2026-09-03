"use client";

import { usePathname } from "next/navigation";
import FooterSection from "@/app/FooterSection/page";

export default function SiteFooter() {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  return <FooterSection />;
}
