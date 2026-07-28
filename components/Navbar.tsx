"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    if (pathname !== "/") return;

    const handleScroll = () => {
      const profileSection = document.getElementById("profile-section");
      if (profileSection) {
        const rect = profileSection.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.5) {
          setActiveSection("profile");
        } else {
          setActiveSection("home");
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const navItems = [
    { name: "Home", href: "/", id: "home" },
    { name: "Profile", href: "/#profile-section", id: "profile" },
    { name: "Portfolio", href: "/portofolio", id: "portfolio" },
    { name: "Contact", href: "/kontak", id: "contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#011C40]/80 backdrop-blur-md border-b border-[#54ACBF]/20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        
        {/* LOGO TYPOGRAPHY FAUZI */}
        <div className="text-xl sm:text-2xl font-black uppercase tracking-widest text-white select-none">
          FAUZI<span className="text-[#A7EBF2]">.</span>
        </div>

        {/* NAVIGASI TOMBOL KAPSUL */}
        <nav className="flex items-center gap-1.5 sm:gap-2 bg-[#023859]/60 p-1.5 rounded-full border border-[#54ACBF]/30 shadow-inner">
          {navItems.map((item) => {
            let isActive = false;
            if (pathname === "/") {
              if (item.id === "home" && activeSection === "home") isActive = true;
              if (item.id === "profile" && activeSection === "profile") isActive = true;
            } else {
              if (pathname.startsWith(item.href) && item.id !== "home" && item.id !== "profile") isActive = true;
            }

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`px-3.5 sm:px-5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? "bg-[#A7EBF2] text-[#011C40] font-bold shadow-[0_0_15px_rgba(167,235,242,0.4)] scale-105"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

      </div>
    </header>
  );
}