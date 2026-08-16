"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { useCartStore } from "@/features/cart/store/cart-store";
import { UserMenu } from "@/features/auth/components/user-menu";
import { CartSheet } from "@/features/cart/components/cart-sheet";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const items = useCartStore((state) => state.items);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = [
    { name: "Collection", href: "/products" },
    { name: "Featured", href: "/#featured" },
    { name: "Orders", href: "/orders" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="font-serif text-3xl font-normal tracking-widest text-stone-900">
              LUXE
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-widest font-medium text-stone-600 hover:text-stone-950 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Icons & User Menu */}
          <div className="flex items-center space-x-5">
            <Link href="/products" className="text-stone-600 hover:text-stone-900 transition-colors" aria-label="Search">
              <Search className="w-5 h-5 stroke-[1.5]" />
            </Link>

            <UserMenu />

            <CartSheet>
              <button className="relative p-2 text-stone-600 hover:text-stone-900 transition-colors" aria-label="Shopping Cart">
                <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
                {mounted && totalItems > 0 && (
                  <span className="absolute 0 top-0 right-0 bg-stone-900 text-stone-50 text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
            </CartSheet>
            
            {/* Mobile Menu Button */}
            <div className="md:hidden ml-2 flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-stone-800 hover:text-stone-950 p-1"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-stone-200 animate-slide-up">
          <div className="px-4 pt-4 pb-6 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block py-2 text-sm uppercase tracking-wider font-medium text-stone-800 hover:text-stone-950"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
