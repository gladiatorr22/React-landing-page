import React from 'react'
import { mockProducts } from '../data/mockProducts'
import ProductCard from '../components/ProductCard'
import ProductFilter from '../components/ProductFilter'

export default function Products() {
    return (
        <div className="w-full bg-gray-50 min-h-screen">
            {/* Hero Header */}
            <section className="py-16 sm:py-20 md:py-24 bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-gray-900 mb-4 animate-fade-in">
                        All Products
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-700 font-light animate-fade-in" style={{ animationDelay: '0.1s' }}>
                        Discover our complete collection
                    </p>
                </div>
            </section>
            
            <div className="py-16 sm:py-20 md:py-24">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="flex flex-col lg:flex-row gap-16 lg:gap-20">
                        {/* Filter Sidebar */}
                        <div className="lg:w-1/4">
                            <ProductFilter />
                        </div>
                        
                        {/* Products Grid */}
                        <div className="flex-1 lg:w-3/4">
                            {/* Sort Dropdown */}
                            <div className="mb-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <p className="text-sm sm:text-base text-gray-700 font-light">
                                    {mockProducts.length} products
                                </p>
                                <div className="relative">
                                    <select className="appearance-none bg-white border border-gray-300 rounded-lg px-6 py-3 pr-10 text-sm sm:text-base text-gray-900 font-light focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 transition-all duration-300">
                                        <option>Sort by: Featured</option>
                                        <option>Sort by: Price Low to High</option>
                                        <option>Sort by: Price High to Low</option>
                                        <option>Sort by: Newest</option>
                                    </select>
                                    <svg
                                        className="absolute right-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        strokeWidth={1.5}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                            
                            {/* Products Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 sm:gap-16 lg:gap-20">
                                {mockProducts.map((product, index) => (
                                    <div key={product.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
                                        <ProductCard product={product} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

