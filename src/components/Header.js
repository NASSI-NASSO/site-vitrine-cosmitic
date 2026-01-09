/*import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {//Logo }
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-pink-600">
              Cosmetics Brand
            </Link>
          </div>
          {// Navigation }
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-pink-600 transition-colors duration-200">
              Home
            </Link>
            <Link href="/services" className="text-gray-700 hover:text-pink-600 transition-colors duration-200">
              Services
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-pink-600 transition-colors duration-200">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-pink-600 transition-colors duration-200">
              Contact
            </Link>
          </nav>
          {// Mobile menu button }
          <div className="md:hidden">
            <button className="text-gray-700 hover:text-pink-600 focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
        {// Mobile Navigation }
        <div className="md:hidden">
          <nav className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="/" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-pink-600">
              Home
            </Link>
            <Link href="/services" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-pink-600">
              Services
            </Link>
            <Link href="/about" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-pink-600">
              About
            </Link>
            <Link href="/contact" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-pink-600">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}*/import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary">
          NextVibe
        </h1>

        <ul className="flex gap-6 font-medium">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}

