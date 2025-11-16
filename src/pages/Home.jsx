import React from 'react'
import { Link } from 'react-router-dom'
import { mockProducts } from '../data/mockProducts'
import ProductCard from '../components/ProductCard'

export default function Home() {
    // Get first 4 products for featured section
    const featuredProducts = mockProducts.slice(0, 4)

    return (
        <div className="w-full overflow-hidden">
            {/* Hero Section with Background Video */}
            <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
                {/* Background Video - Soft Pastel Nature (15 seconds) */}
                <div className="absolute inset-0 z-0">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                        poster="https://placehold.co/1920x1080/F5E6F0/FFF?text=Radiance"
                    >
                        {/* Custom AI-generated video - Soft pastel skincare/nature aesthetic */}
                        <source src="https://videos.pexels.com/video-files/3045163/3045163-hd_1920_1080_25fps.mp4" type="video/mp4" />
                        {/* Replace with your custom AI-generated video: */}
                        {/* <source src="/videos/ai-hero-skincare.mp4" type="video/mp4" /> */}
                        {/* Fallback image with pastel theme */}
                        <img
                            src="https://placehold.co/1920x1080/F5E6F0/FFF?text=Radiance"
                            alt="Hero background"
                            className="w-full h-full object-cover"
                        />
                    </video>
                    {/* Soft pastel overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-b from-purple-200/30 via-pink-100/20 to-rose-200/30"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-100/20 via-transparent to-pink-100/20"></div>
                </div>
                
                {/* Hero Content */}
                <div className="relative z-10 text-center px-6 sm:px-8 lg:px-12 max-w-5xl mx-auto animate-fade-in">
                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-white mb-6 sm:mb-8 drop-shadow-2xl animate-slide-up">
                        Radiance
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl font-light text-white/95 mb-10 sm:mb-12 max-w-2xl mx-auto drop-shadow-lg animate-slide-up leading-relaxed" style={{ animationDelay: '0.2s' }}>
                        Transform your skin with nature's purest ingredients
                    </p>
                    <Link
                        to="/products"
                        className="inline-block px-8 py-4 sm:px-10 sm:py-5 bg-white/95 backdrop-blur-sm text-gray-900 font-light tracking-wide rounded-full hover:bg-white transition-all duration-500 text-base sm:text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 animate-slide-up"
                        style={{ animationDelay: '0.4s' }}
                    >
                        Discover Products
                    </Link>
                </div>
                
                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
                    <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </section>

            {/* Featured Products Section */}
            <section className="py-20 sm:py-28 md:py-36 lg:py-40 bg-gradient-to-b from-white via-purple-50/30 to-pink-50/20">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="text-center mb-16 sm:mb-20 md:mb-24 animate-fade-in">
                        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-gray-900 mb-4">
                            Our Best-Sellers
                        </h2>
                        <p className="text-lg sm:text-xl text-gray-800 font-light max-w-2xl mx-auto">
                            Carefully curated formulas for radiant, healthy skin
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 lg:gap-16">
                        {featuredProducts.map((product, index) => (
                            <div key={product.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Category Section - Horizontal Scroll with Square Boxes */}
            <section className="py-20 sm:py-28 md:py-36 lg:py-40 bg-gradient-to-b from-pink-50/20 via-white to-purple-50/30">
                {/* Title container */}
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mb-12 sm:mb-16">
                    <div className="text-center animate-fade-in">
                        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-gray-900 mb-4">
                            Shop by Category
                        </h2>
                    </div>
                </div>
                
                {/* Horizontal Scrolling Container */}
                <div className="flex overflow-x-auto gap-6 sm:gap-8 pb-6 no-scrollbar px-6 sm:px-8 lg:px-12">
                    {[
                        { name: 'Cleansers', image: 'https://placehold.co/400x400/F5E6F0/333?text=Cleansers' },
                        { name: 'Serums', image: 'https://placehold.co/400x400/FCE7F3/333?text=Serums' },
                        { name: 'Moisturizers', image: 'https://placehold.co/400x400/E9D5FF/333?text=Moisturizers' },
                        { name: 'Masks', image: 'https://placehold.co/400x400/DDD6FE/333?text=Masks' },
                        { name: 'Toners', image: 'https://placehold.co/400x400/FAD5E5/333?text=Toners' }
                    ].map((category, index) => (
                    <Link
                        key={category.name}
                        to="/products"
                        className="group relative block overflow-hidden animate-fade-in flex-shrink-0 w-48 sm:w-56 lg:w-64"
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <div className="aspect-square overflow-hidden rounded-lg border border-gray-200/50 shadow-md hover:shadow-xl transition-all duration-500 bg-gradient-to-br from-purple-50/50 via-pink-50/30 to-rose-50/50">
                            <img
                                src={category.image}
                                alt={category.name}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
                            {/* Category name inside box */}
                            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                                <h3 className="text-lg sm:text-xl font-normal tracking-tight text-white drop-shadow-lg">
                                    {category.name}
                                </h3>
                            </div>
                        </div>
                    </Link>
                    ))}
                </div>
            </section>

            {/* Brand Mission Section */}
            <section className="py-20 sm:py-28 md:py-36 lg:py-40 bg-gradient-to-b from-white via-rose-50/20 to-purple-50/30">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-20 items-center">
                        <div className="animate-slide-in-left">
                            <div className="relative">
                                <div className="relative aspect-square bg-gray-100 overflow-hidden rounded-lg border border-gray-200 shadow-lg">
                                    <img
                                        src="https://placehold.co/1000x1000/F5F5F5/333?text=Clean+Vegan+Cruelty-Free"
                                        alt="Brand mission"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="animate-slide-in-right">
                            <h2 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-gray-900 mb-6 sm:mb-8">
                                Clean. Vegan.<br />Cruelty-Free.
                            </h2>
                            <div className="space-y-6 text-lg sm:text-xl text-gray-800 font-light leading-relaxed">
                                <p>
                                    Our commitment to your skin's health goes beyond the surface. Every product is
                                    carefully crafted with clean, plant-based ingredients that are never tested on animals.
                                </p>
                                <p>
                                    We believe in the power of nature to transform your skincare routine, providing
                                    effective solutions that are gentle, sustainable, and ethically produced.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Routine Builder CTA */}
            <section className="py-20 sm:py-28 md:py-36 lg:py-40 bg-gradient-to-br from-purple-100/40 via-pink-100/30 to-rose-100/40 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-200/20 via-transparent to-pink-200/20"></div>
                <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center animate-fade-in">
                    <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-gray-900 mb-6 sm:mb-8">
                        Find Your Perfect Routine
                    </h2>
                    <p className="text-lg sm:text-xl md:text-2xl font-light text-gray-700 mb-10 sm:mb-12 max-w-2xl mx-auto leading-relaxed">
                        Take our personalized quiz to discover the skincare products that are perfect for your
                        unique skin type and concerns.
                    </p>
                    <button className="inline-block px-8 py-4 sm:px-10 sm:py-5 bg-white/90 backdrop-blur-sm text-gray-900 font-light tracking-wide rounded-full hover:bg-white transition-all duration-500 text-base sm:text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 border border-gray-200/50">
                        Start the Quiz
                    </button>
                </div>
            </section>
        </div>
    );
}