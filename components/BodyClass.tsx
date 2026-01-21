"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function BodyClass() {
  const pathname = usePathname();

  useEffect(() => {
    const body = document.body;
    
    // Pages that should have transparent header (index-page class)
    const transparentHeaderPages = [
      "/",
      "/services/event-management",
      "/services/online-registration",
      "/services/digital-creative",
      "/portfolio",
      "/shop",
      "/contact"
    ];
    
    // Add index-page class for transparent header pages
    if (transparentHeaderPages.includes(pathname)) {
      body.classList.add("index-page");
    } else {
      body.classList.remove("index-page");
    }
    
    return () => {
      body.classList.remove("index-page");
    };
  }, [pathname]);

  return null;
}

