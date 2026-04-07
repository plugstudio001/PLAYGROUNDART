import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ShoppingBag, Search, Menu, User, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query) {
      setSearchParams({ search: query });
      if (window.location.pathname !== '/shop') {
        navigate('/shop');
      }
    } else {
      searchParams.delete('search');
      setSearchParams(searchParams);
    }
  };

  return (
    <header id="main-header" className="sticky top-0 z-50 bg-black border-b border-yellow-600">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-serif font-bold tracking-tighter text-yellow-500">
          PLAYGROUND ART
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white">
          {user?.email === 'franklinemose19@gmail.com' && (
            <Link to="/admin" className="hover:text-yellow-500">Admin</Link>
          )}
          <Link to="/shop" className="hover:text-yellow-500">Shop</Link>
          <Link to="/about" className="hover:text-yellow-500">About</Link>
          <Link to="/contact" className="hover:text-yellow-500">Contact</Link>
        </div>
        <div className="flex items-center gap-4 text-white">
          {isSearchOpen ? (
            <div className="flex items-center gap-2 bg-gray-900 rounded-full px-4 py-1">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={handleSearch}
                className="bg-transparent outline-none text-sm w-32 text-white"
                autoFocus
              />
              <button onClick={() => setIsSearchOpen(false)}><X size={16} /></button>
            </div>
          ) : (
            <button aria-label="Search" onClick={() => setIsSearchOpen(true)} className="p-2 hover:bg-gray-800 rounded-full"><Search size={20} /></button>
          )}
          <Link to="/cart" aria-label="Cart" className="p-2 hover:bg-gray-800 rounded-full"><ShoppingBag size={20} /></Link>
          {user ? (
            <button onClick={logout} className="p-2 hover:bg-gray-800 rounded-full"><User size={20} className="text-green-500" /></button>
          ) : (
            <Link to="/auth" aria-label="Sign In" className="p-2 hover:bg-gray-800 rounded-full"><User size={20} /></Link>
          )}
          <button className="md:hidden p-2"><Menu size={20} /></button>
        </div>
      </nav>
    </header>
  );
}
