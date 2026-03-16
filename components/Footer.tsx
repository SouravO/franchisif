import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Twitter, Linkedin, Instagram, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white py-16 px-6 md:px-20 relative border-t border-white/5 snap-section">
      <div className="absolute inset-0 radial-glow opacity-20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        {/* Brand column */}
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2 mb-6">
            <Image src="/logo.png" alt="Franchisify Logo" width={80} height={80} />
          </Link>
          <p className="text-gray-400 text-sm max-w-sm mb-8 leading-relaxed">
            The new standard of global franchising. We transform ambitious businesses 
            into thriving global networks with complete support at every step.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors text-white hover:text-[#3B79BD]">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors text-white hover:text-[#3B79BD]">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors text-white hover:text-[#3B79BD]">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Links Column 1 */}
        <div>
          <h4 className="font-bold text-lg mb-6 text-white tracking-wide">Company</h4>
          <ul className="space-y-4">
            <li>
              <Link href="/about" className="text-gray-400 hover:text-white transition-colors text-sm">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">
                Contact
              </Link>
            </li>
            <li>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Careers
              </Link>
            </li>
            <li>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Blog
              </Link>
            </li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div>
          <h4 className="font-bold text-lg mb-6 text-white tracking-wide">Legal</h4>
          <ul className="space-y-4">
            <li>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Cookie Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center relative z-10 gap-4">
        <p className="text-gray-500 text-xs">
          © {new Date().getFullYear()} Franchisify Global. All rights reserved.
        </p>
        <p className="text-gray-500 text-xs flex items-center gap-1">
          Designed for growth <ArrowRight className="w-3 h-3" />
        </p>
      </div>
    </footer>
  );
}
