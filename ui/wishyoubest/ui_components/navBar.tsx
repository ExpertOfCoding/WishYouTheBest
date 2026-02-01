"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Julius_Sans_One } from "next/font/google";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const juliusSansOne = Julius_Sans_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-julius-sans-one",
});

export default function Navbar(props: { style: { [key: string]: string } }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-1/2 -translate-x-1/2 z-30 border-white/10 transition duration-500 ease-in-out w-screen sm:w-1/2 "
      style={{
        ...props.style,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-black/50 sm:bg-transparent">
        <div className="flex items-center justify-between h-16">
          {/* Left Navigation */}
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className={`flex items-center gap-2 text-white text-lg sm:text-xl ${juliusSansOne.className} hover:text-violet-400 transition-colors relative`}
            >
              <span>Home</span>
              <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-white"></span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <Link
                href="/about"
                className="text-white/80 hover:text-white transition-colors text-base"
              >
                About Us
              </Link>
              <Link
                href="/community"
                className="text-white/80 hover:text-white transition-colors text-base"
              >
                Community
              </Link>
              <Link
                href="/?target=sss"
                className="text-white/80 hover:text-white transition-colors text-base"
              >
                SSS
              </Link>
            </div>
          </div>

          {/* Right Side - Login/Sign Up */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="outline"
              className="text-white hover:text-violet-400 hover:bg-white/10 active:opacity-70 transition-opacity duration-75 bg-transparent border-white/30"
            >
              Login/Sign Up
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4 ">
            <Link
              href="/about"
              className="block text-white/80 hover:text-white transition-colors py-2"
              onClick={() => setIsOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="/community"
              className="block text-white/80 hover:text-white transition-colors py-2"
              onClick={() => setIsOpen(false)}
            >
              Community
            </Link>
            <Link
              href="/?target=sss"
              className="block text-white/80 hover:text-white transition-colors py-2"
              onClick={() => setIsOpen(false)}
            >
              SSS
            </Link>

            <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
              <Button
                variant="outline"
                className="text-white hover:text-violet-400 hover:bg-white/10 w-full bg-transparent border-white/30"
              >
                Login/Sign Up
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
