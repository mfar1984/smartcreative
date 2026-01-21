"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function HeaderLogo() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Image 
      src={scrolled ? "/assets/img/logo.png" : "/assets/img/header-logo.png"}
      alt="Smart Digital Creative" 
      width={100} 
      height={36} 
      priority 
      unoptimized 
    />
  );
}

