// components/Navbar.js
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react'; // Lucide for icons

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-black text-white shadow px-4 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Site Title */}
        <div className="text-2xl font-bold">
          <Link href="/">Trekking Nepal</Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-6 text-lg items-center">
          <Link href="/" className="hover:text-yellow-400 transition">Home</Link>
          <Link href="/about" className="hover:text-yellow-400 transition">About</Link>
          <Link href="/blogs" className="hover:text-yellow-400 transition">Blogs</Link>
          <Link href="/gallery" className="hover:text-yellow-400 transition">Gallery</Link>
          <Link href="/travels" className="hover:text-yellow-400 transition">Travels</Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button onClick={toggleMenu}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col space-y-4 mt-4 text-lg text-center">
          <Link href="/" className="hover:text-yellow-400" onClick={toggleMenu}>Home</Link>
          <Link href="/about" className="hover:text-yellow-400" onClick={toggleMenu}>About</Link>
          <Link href="/blogs" className="hover:text-yellow-400" onClick={toggleMenu}>Blogs</Link>
          <Link href="/gallery" className="hover:text-yellow-400" onClick={toggleMenu}>Gallery</Link>
          <Link href="/travels" className="hover:text-yellow-400" onClick={toggleMenu}>Travels</Link>
        </div>
      )}
    </nav>
  );
}
