import { useState } from 'react'
import { Link } from 'react-router-dom'
import { NavLink } from 'react-router-dom'

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [skinTypesDropdownOpen, setSkinTypesDropdownOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false) // Added for search
  const cartItemCount = 0 // This will be dynamic in a real app

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 bg-white/80 backdrop-blur-xl border-b border-gray-100/50">
      <nav className="px-6 py-4 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1920px] flex-wrap items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <span className="text-xl sm:text-2xl logo-font text-gray-900 group-hover:text-gray-700 transition-colors duration-300">
              Radiance
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-center">
            <ul className="flex items-center space-x-10 xl:space-x-12">
              <li>
                <NavLink
                  to="/products"
                  className={({ isActive }) =>
                    `text-sm font-normal tracking-wide transition-all duration-300 ${
                      isActive
                        ? 'text-gray-900'
                        : 'text-gray-600 hover:text-gray-900'
                    }`
                  }
                >
                  Shop
                </NavLink>
              </li>
              <li className="relative">
                <button
                  onMouseEnter={() => setSkinTypesDropdownOpen(true)}
                  onMouseLeave={() => setSkinTypesDropdownOpen(false)}
                  className="text-sm font-normal tracking-wide text-gray-600 hover:text-gray-900 transition-all duration-300 flex items-center"
                >
                  Skin Types
                  <svg className="ml-1 h-3 w-3 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {skinTypesDropdownOpen && (
                  <div
                    onMouseEnter={() => setSkinTypesDropdownOpen(true)}
                    onMouseLeave={() => setSkinTypesDropdownOpen(false)}
                    className="absolute left-1/2 -translate-x-1/2 mt-4 w-48 bg-white/95 backdrop-blur-xl rounded-lg shadow-xl border border-gray-100 py-3 z-50 animate-fade-in"
                  >
                    <a href="#" className="block px-5 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50/50 transition-colors duration-200">Oily</a>
                    <a href="#" className="block px-5 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50/50 transition-colors duration-200">Dry</a>
                    <a href="#" className="block px-5 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50/50 transition-colors duration-200">Combination</a>
                    <a href="#" className="block px-5 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50/50 transition-colors duration-200">Sensitive</a>
                  </div>
                )}
              </li>
              <li>
                <NavLink
                  to="/our-story"
                  className={({ isActive }) =>
                    `text-sm font-normal tracking-wide transition-all duration-300 ${
                      isActive
                        ? 'text-gray-900'
                        : 'text-gray-600 hover:text-gray-900'
                    }`
                  }
                >
                  Our Story
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    `text-sm font-normal tracking-wide transition-all duration-300 ${
                      isActive
                        ? 'text-gray-900'
                        : 'text-gray-600 hover:text-gray-900'
                    }`
                  }
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Desktop Action Icons */}
          <div className="hidden items-center space-x-6 lg:flex lg:order-3">
            {/* Search Icon */}
            <button
              onClick={() => setIsSearchOpen(true)} // Toggle search
              className="p-2 text-gray-600 hover:text-gray-900 transition-all duration-300 focus:outline-none"
              aria-label="Search"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </button>
            {/* Account Icon */}
            <Link
              to="/login"
              className="p-2 text-gray-600 hover:text-gray-900 transition-all duration-300 focus:outline-none"
              aria-label="Account"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </Link>
            {/* Cart Icon with Badge */}
            <Link
              to="/cart"
              className="relative p-2 text-gray-600 hover:text-gray-900 transition-all duration-300 focus:outline-none"
              aria-label="Shopping cart"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center w-4 h-4 text-[10px] font-medium text-white transform translate-x-1/2 -translate-y-1/2 bg-gray-900 rounded-full">
                  {cartItemCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <Link
              to="/cart"
              className="relative p-2 text-gray-700 hover:text-gray-900 transition-colors duration-200"
              aria-label="Shopping cart"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-light leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-gray-900 rounded-full">
                  {cartItemCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 text-gray-700 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300"
              aria-label="Toggle mobile menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
          }`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 border-t border-gray-200 mt-3">
            <NavLink
              to="/products"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 text-base font-normal rounded-md transition-colors duration-200 ${
                  isActive
                    ? 'text-gray-900 bg-gray-50'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              Shop All
            </NavLink>
            <button
              className="w-full text-left block px-3 py-2 text-base font-normal rounded-md text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors duration-200"
            >
              Skin Types
            </button>
            <NavLink
              to="/our-story"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 text-base font-normal rounded-md transition-colors duration-200 ${
                  isActive
                    ? 'text-gray-900 bg-gray-50'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              Our Story
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 text-base font-normal rounded-md transition-colors duration-200 ${
                  isActive
                    ? 'text-gray-900 bg-gray-50'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              Contact
            </NavLink>
            <div className="pt-2 space-y-1 border-t border-gray-200 mt-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center px-3 py-2 text-base font-medium text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-colors duration-200"
              >
                <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Account
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div 
          className="fixed inset-0 z-[99] bg-black/30 backdrop-blur-sm animate-fade-in" 
          onClick={() => setIsSearchOpen(false)}
        >
          <div 
            className="relative w-full max-w-xl mx-auto mt-24 sm:mt-32 p-6" 
            onClick={(e) => e.stopPropagation()}
          >
            <input
              type="search"
              placeholder="Search for products..."
              className="w-full p-4 pl-6 pr-16 text-lg text-gray-900 bg-white border border-gray-300 rounded-lg shadow-xl focus:ring-2 focus:ring-gray-900 focus:outline-none"
              autoFocus
            />
            <button
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-1/2 right-3 -translate-y-1/2 h-full px-5 text-gray-600 hover:text-gray-900"
              aria-label="Close search"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header