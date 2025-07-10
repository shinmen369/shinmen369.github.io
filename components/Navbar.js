// components/Navbar.js
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Search } from 'lucide-react';
import { useRouter } from 'next/router';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const router = useRouter();

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
      setQuery('');
      setIsOpen(false); // Close mobile menu after search
    }
  };

  return (
    <nav className="bg-black text-white shadow px-4 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Site Title */}
        <div className="text-2xl font-bold">
          <Link href="/">Trekking Nepal</Link>
        </div>

        {/* Desktop Search */}
        <div className="hidden md:flex items-center space-x-4">
          <form onSubmit={handleSearch} className="flex">
            <input
              type="text"
              placeholder="Search blogs & itenaries..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="rounded-l px-3 py-1 text-black bg-white outline-none w-64 focus:ring-2 focus:ring-yellow-400 focus:ring-offset-1"
            />
            <button
              type="submit"
              className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1 rounded-r font-semibold flex items-center justify-center"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
          </form>

          {/* Desktop Nav */}
          <div className="flex space-x-6 text-lg items-center">
            <Link href="/" className="hover:text-yellow-400 transition">Home</Link>
            <Link href="/about" className="hover:text-yellow-400 transition">About</Link>
            <Link href="/blogs" className="hover:text-yellow-400 transition">Blogs</Link>
            <Link href="/gallery" className="hover:text-yellow-400 transition">Gallery</Link>
            <Link href="/travels" className="hover:text-yellow-400 transition">Travels</Link>
          </div>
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
          <form onSubmit={handleSearch} className="flex px-4">
            <input
              type="text"
              placeholder="Search..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 px-3 py-1 rounded-l text-black bg-white outline-none"
            />
            <button
              type="submit"
              className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1 rounded-r flex items-center justify-center"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
          </form>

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
