"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/Event/main", label: "Events" },
    { href: "/Schedule", label: "Schedule" },
    { href: "/About", label: "Contact" },
  ];
 
  return (
    <header className="bg-gray-950 shadow-lg p-5 sticky top-0 z-50 flex justify-between items-center">
      <Link href="/" className="text-3xl font-bold text-indigo-400">
        Fest<span className="text-white">2K25</span>
      </Link>

      <nav className="space-x-6 text-gray-300 font-semibold">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`hover:text-indigo-400 transition ${
              pathname === link.href ? "text-indigo-400" : ""
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
