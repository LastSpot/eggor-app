"use client";

import Logo from "@/components/global/Logo";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navigationItems = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Search", href: "/search" },
  { name: "Wallet", href: "/wallet" },
  { name: "Account", href: "/account" },
  { name: "Settings", href: "/settings" },
];

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav>
      <div className="flex flex-row items-center justify-between px-2 md:px-6 py-2">
        <Link href="/dashboard">
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex flex-row gap-4">
          {navigationItems.map((item) => (
            <Button
              variant="link"
              className="text-black"
              asChild
              key={item.name}
            >
              <Link key={item.name} href={item.href}>
                {item.name}
              </Link>
            </Button>
          ))}
          {/* <Button className="cursor-pointer rounded-2xl" asChild>
            <Link href="/">Refer a friend</Link>
          </Button> */}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-black/10 mt-4 pt-4 text-center">
          <div className="flex flex-col space-y-4">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-black/80 hover:text-black transition-colors px-2 py-1"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
          {/* <Button className="cursor-pointer rounded-2xl mt-4" asChild>
            <Link href="/">Refer a friend</Link>
          </Button> */}
        </div>
      )}
    </nav>
  );
}
