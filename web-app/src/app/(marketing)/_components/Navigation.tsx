"use client";

import { useState, useEffect } from "react";
import Logo from "@/components/global/Logo";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [showCTA, setShowCTA] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.25;
      const currentScroll = window.scrollY;
      setShowCTA(currentScroll > threshold);
      setIsScrolled(currentScroll > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`px-6 py-4 backdrop-blur-sm sticky top-0 z-50 transition-shadow ${
        isScrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-row items-center justify-between">
        <Link href="/">
          <Logo />
        </Link>

        {showCTA && (
          <div className="flex flex-row gap-4">
            <Button className="cursor-pointer rounded-md">
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
