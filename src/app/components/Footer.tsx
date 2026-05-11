import { Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#5a4a3a] text-[#f5f2ed]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Newsletter */}
          <div>
            <h3 className="text-lg mb-4">Stay Connected</h3>
            <p className="text-sm text-[#d4cec0] mb-4">
              Subscribe to our newsletter for seasonal recipes and updates.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-[#6b5a4a] text-[#f5f2ed] placeholder-[#a89885] border-none rounded-l focus:outline-none focus:ring-2 focus:ring-[#8b7355]"
              />
              <button className="px-6 py-2 bg-[#8b7355] hover:bg-[#9d8566] transition-colors rounded-r">
                Join
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg mb-4">Quick Links</h3>
            <div className="space-y-2 text-sm">
              <Link href="/menu" className="block text-[#d4cec0] hover:text-white transition-colors">
                Menu
              </Link>
              <Link href="/about" className="block text-[#d4cec0] hover:text-white transition-colors">
                Our Story
              </Link>
              <Link href="/catering" className="block text-[#d4cec0] hover:text-white transition-colors">
                Catering
              </Link>
              <Link href="/contact" className="block text-[#d4cec0] hover:text-white transition-colors">
                Locations
              </Link>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-[#d4cec0] hover:text-white transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-[#d4cec0] hover:text-white transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-[#d4cec0] hover:text-white transition-colors">
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#6b5a4a] text-sm text-[#a89885] flex flex-col md:flex-row justify-between items-center">
          <p>&copy; 2026 Masala Grove. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
