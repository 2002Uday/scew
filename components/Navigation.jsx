'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X, Compass } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const [currentPath, setCurrentPath] = useState(pathname || '/');

  useEffect(() => {
    setCurrentPath(pathname || '/');
    console.log("Pathname:", pathname);
  }, [pathname]);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Products', href: '/products' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 pt-5">
      <div className="max-w-xs sm:max-w-xl md:max-w-2xl lg:max-w-5xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-primary/90 backdrop-blur-md border shadow-md rounded-full">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <img src="/assets/logos/full-white-logo.png" alt="Shree Chamunda Engineering Works" className="h-12 lg:h-16 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`hover:text-white transition-colors duration-200 font-medium ${ currentPath === item.href ? 'text-white font-bold' : 'text-gray-950' }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-primary transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden absolute w-3/5 top-8 right-10">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-card border border-border shadow-md rounded-xl">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-3 py-2 hover:text-primary transition-colors duration-200 font-medium ${ currentPath === item.href ? 'text-primary font-bold' : 'text-gray-950' }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}