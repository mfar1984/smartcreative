"use client";

import Link from "next/link";
import Menu from "./Menu";
import HeaderLogo from "./HeaderLogo";

export default function Header() {
  return (
    <header id="header" className="header d-flex align-items-center fixed-top">
      <div className="container-fluid container-xl position-relative d-flex align-items-center">
        <Link href="/" className="logo d-flex align-items-center me-auto">
          <HeaderLogo />
        </Link>
        <Menu />
      </div>
    </header>
  );
}

