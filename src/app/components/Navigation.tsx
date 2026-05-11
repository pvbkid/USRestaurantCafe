"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#f5f2ed] border-b border-[#e8e3d9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl text-[#5a4a3a] tracking-tight">
            Masala Grove
          </Link>

          {/* Desktop menu */}
          <div className="hidden md:flex space-x-8">
            <Link href="/menu" className="text-[#5a4a3a] hover:text-[#8b7355] transition-colors">
              Menu
            </Link>
            <Link href="/about" className="text-[#5a4a3a] hover:text-[#8b7355] transition-colors">
              About
            </Link>
            <Link href="/catering" className="text-[#5a4a3a] hover:text-[#8b7355] transition-colors">
              Catering
            </Link>
            <Link href="/blog" className="text-[#5a4a3a] hover:text-[#8b7355] transition-colors">
              Stories
            </Link>
            <Link href="/contact" className="text-[#5a4a3a] hover:text-[#8b7355] transition-colors">
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[#5a4a3a]"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/menu"
              className="block text-[#5a4a3a] hover:text-[#8b7355] py-2"
              onClick={() => setIsOpen(false)}
            >
              Menu
            </Link>
            <Link
              href="/about"
              className="block text-[#5a4a3a] hover:text-[#8b7355] py-2"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              href="/catering"
              className="block text-[#5a4a3a] hover:text-[#8b7355] py-2"
              onClick={() => setIsOpen(false)}
            >
              Catering
            </Link>
            <Link
              href="/blog"
              className="block text-[#5a4a3a] hover:text-[#8b7355] py-2"
              onClick={() => setIsOpen(false)}
            >
              Stories
            </Link>
            <Link
              href="/contact"
              className="block text-[#5a4a3a] hover:text-[#8b7355] py-2"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
