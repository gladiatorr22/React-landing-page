import { Link } from "react-router-dom";
import React, { useState } from "react";


export default function Footer() {
    const [email, setEmail] = useState('')

    const handleSubscribe = (e) => {
        e.preventDefault()
        // Handle subscription logic here
        setEmail('')
    }

    return (
        <footer className="w-full bg-gradient-to-t from-purple-50/40 via-pink-50/30 to-white border-t border-gray-200/50">
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
                {/* Newsletter Section */}
                <div className="mb-16 sm:mb-20 pb-16 sm:pb-20 border-b border-gray-200">
                    <div className="max-w-2xl mx-auto text-center">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight text-gray-900 mb-4 sm:mb-6">
                            Updates and 10% off your first order.
                        </h2>
                        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-md mx-auto">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="flex-1 px-6 py-4 border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 transition-all duration-300 text-sm sm:text-base bg-white"
                                required
                            />
                            <button
                                type="submit"
                                className="px-8 py-4 bg-gray-900 hover:bg-gray-800 text-white font-medium tracking-wide transition-all duration-300 text-sm sm:text-base whitespace-nowrap"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="flex flex-col gap-12 md:flex-row md:justify-between">
                    {/* Brand Name */}
                    <div className="mb-4 md:mb-0">
                        <Link to="/" className="inline-block">
                            <span className="text-2xl sm:text-3xl logo-font text-gray-900">
                                Radiance
                            </span>
                        </Link>
                    </div>
                    
                    {/* Links Grid */}
                    <div className="grid grid-cols-2 gap-12 sm:gap-16 sm:grid-cols-3">
                        {/* Shop */}
                        <div>
                            <h2 className="mb-6 text-xs font-light tracking-widest text-gray-900 uppercase">
                                Shop
                            </h2>
                            <ul className="space-y-4">
                                <li>
                                    <Link 
                                        to="/products" 
                                        className="text-sm text-gray-600 font-normal hover:text-gray-900 transition-colors duration-300"
                                    >
                                        Cleansers
                                    </Link>
                                </li>
                                <li>
                                    <Link 
                                        to="/products" 
                                        className="text-sm text-gray-600 font-normal hover:text-gray-900 transition-colors duration-300"
                                    >
                                        Serums
                                    </Link>
                                </li>
                                <li>
                                    <Link 
                                        to="/products" 
                                        className="text-sm text-gray-600 font-normal hover:text-gray-900 transition-colors duration-300"
                                    >
                                        Moisturizers
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        
                        {/* Follow Us */}
                        <div>
                            <h2 className="mb-6 text-xs font-light tracking-widest text-gray-900 uppercase">
                                Follow us
                            </h2>
                            <ul className="space-y-4">
                                <li>
                                    <a
                                        href="#"
                                        className="text-sm text-gray-600 font-normal hover:text-gray-900 transition-colors duration-300"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Instagram
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-sm text-gray-600 font-normal hover:text-gray-900 transition-colors duration-300"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        TikTok
                                    </a>
                                </li>
                            </ul>
                        </div>
                        
                        {/* Legal */}
                        <div>
                            <h2 className="mb-6 text-xs font-light tracking-widest text-gray-900 uppercase">
                                Legal
                            </h2>
                            <ul className="space-y-4">
                                <li>
                                    <Link 
                                        to="#" 
                                        className="text-sm text-gray-600 font-normal hover:text-gray-900 transition-colors duration-300"
                                    >
                                        Privacy Policy
                                    </Link>
                                </li>
                                <li>
                                    <Link 
                                        to="#" 
                                        className="text-sm text-gray-600 font-normal hover:text-gray-900 transition-colors duration-300"
                                    >
                                        Terms &amp; Conditions
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                {/* Bottom Section */}
                <div className="mt-16 sm:mt-20 pt-8 border-t border-gray-200">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <span className="text-xs text-gray-500 text-center sm:text-left font-normal">
                            © 2024 Radiance. All Rights Reserved.
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}