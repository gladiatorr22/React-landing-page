import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { mockProducts } from '../data/mockProducts'

export default function ProductDetail() {
    const { productId } = useParams()
    const product = mockProducts.find(p => p.id === parseInt(productId)) || mockProducts[0]
    const [selectedImage, setSelectedImage] = useState(product.imageUrl)
    const [quantity, setQuantity] = useState(1)
    const [activeTab, setActiveTab] = useState('how-to-use')

    // Generate thumbnail images (using same image for demo)
    const thumbnails = [product.imageUrl, product.imageUrl, product.imageUrl, product.imageUrl]

    const handleQuantityChange = (delta) => {
        setQuantity(Math.max(1, quantity + delta))
    }

    return (
        <div className="w-full bg-gray-50 min-h-screen">
            {/* Product Gallery & Info Section */}
            <section className="py-16 sm:py-20 md:py-24 lg:py-32">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-20 mb-20 lg:mb-32">
                        {/* Left Column - Images */}
                        <div className="animate-fade-in">
                            {/* Main Image */}
                            <div className="relative mb-8 bg-gray-100 aspect-square overflow-hidden rounded-lg border border-gray-200 shadow-md group hover:shadow-xl transition-all duration-500">
                                <img
                                    src={selectedImage}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                />
                                {/* Ingredient Hotspots */}
                                <button className="absolute top-1/4 left-1/3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-900 font-normal shadow-lg hover:bg-white transition-all duration-300 opacity-0 group-hover:opacity-100">
                                    <span className="text-xl">+</span>
                                    <span className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 bg-white/95 backdrop-blur-sm rounded-lg shadow-xl p-3 text-sm text-gray-700 whitespace-nowrap pointer-events-none z-10 opacity-0 hover:opacity-100 transition-opacity duration-300">
                                        Vitamin C
                                    </span>
                                </button>
                                <button className="absolute top-1/2 right-1/4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-900 font-normal shadow-lg hover:bg-white transition-all duration-300 opacity-0 group-hover:opacity-100">
                                    <span className="text-xl">+</span>
                                    <span className="absolute top-full right-0 mt-3 bg-white/95 backdrop-blur-sm rounded-lg shadow-xl p-3 text-sm text-gray-700 whitespace-nowrap pointer-events-none z-10 opacity-0 hover:opacity-100 transition-opacity duration-300">
                                        Hyaluronic Acid
                                    </span>
                                </button>
                                <button className="absolute bottom-1/3 left-1/4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-900 font-normal shadow-lg hover:bg-white transition-all duration-300 opacity-0 group-hover:opacity-100">
                                    <span className="text-xl">+</span>
                                    <span className="absolute bottom-full left-0 mb-3 bg-white/95 backdrop-blur-sm rounded-lg shadow-xl p-3 text-sm text-gray-700 whitespace-nowrap pointer-events-none z-10 opacity-0 hover:opacity-100 transition-opacity duration-300">
                                        Niacinamide
                                    </span>
                                </button>
                            </div>
                            
                            {/* Thumbnail Grid */}
                            <div className="grid grid-cols-4 gap-4">
                                {thumbnails.map((thumb, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(thumb)}
                                        className={`aspect-square bg-gray-100 overflow-hidden rounded-lg border transition-all duration-300 ${
                                            selectedImage === thumb
                                                ? 'ring-2 ring-gray-900 ring-offset-2 border-gray-900'
                                                : 'border-gray-200 hover:ring-2 hover:ring-gray-400 ring-offset-2 hover:border-gray-400'
                                        }`}
                                    >
                                        <img
                                            src={thumb}
                                            alt={`${product.name} view ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Right Column - Product Info */}
                        <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                            <div className="sticky top-24 lg:top-32">
                                <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-gray-900 mb-6">
                                    {product.name}
                                </h1>
                                <p className="text-3xl sm:text-4xl font-normal text-gray-900 mb-8">
                                    ${product.price.toFixed(2)}
                                </p>
                                
                                <p className="text-lg sm:text-xl text-gray-700 font-normal leading-relaxed mb-10">
                                    Transform your skin with our premium {product.name.toLowerCase()}. Formulated with
                                    natural ingredients, this product is designed to address {product.concern.join(' and ')}
                                    while being suitable for {product.skinType.join(', ')} skin types.
                                </p>

                                {/* Quantity Selector */}
                                <div className="mb-10">
                                    <label className="block text-sm font-normal text-gray-700 mb-4 tracking-wide uppercase">
                                        Quantity
                                    </label>
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={() => handleQuantityChange(-1)}
                                            className="w-12 h-12 border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 transition-all duration-300 font-normal"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                                            </svg>
                                        </button>
                                        <input
                                            type="number"
                                            value={quantity}
                                            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                            className="w-20 text-center border-b border-gray-300 text-xl font-normal py-2 focus:outline-none focus:border-gray-900 transition-colors duration-300"
                                            min="1"
                                        />
                                        <button
                                            onClick={() => handleQuantityChange(1)}
                                            className="w-12 h-12 border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 transition-all duration-300 font-normal"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>

                                {/* Add to Cart Button */}
                                <button className="w-full sm:w-auto px-12 py-5 bg-gray-900 hover:bg-gray-800 text-white font-medium tracking-wide rounded-lg transition-all duration-300 text-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 mb-12">
                                    Add to Cart
                                </button>

                                {/* Product Details */}
                                <div className="border-t border-gray-200 pt-8 space-y-4">
                                    <div className="flex justify-between text-sm font-normal text-gray-700">
                                        <span className="tracking-wide uppercase">Skin Type</span>
                                        <span className="text-gray-900">{product.skinType.join(', ')}</span>
                                    </div>
                                    <div className="flex justify-between text-sm font-normal text-gray-700">
                                        <span className="tracking-wide uppercase">Concern</span>
                                        <span className="text-gray-900">{product.concern.join(', ')}</span>
                                    </div>
                                    <div className="flex justify-between text-sm font-normal text-gray-700">
                                        <span className="tracking-wide uppercase">Type</span>
                                        <span className="text-gray-900 capitalize">{product.type}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tabs Section */}
            <section className="py-16 sm:py-20 md:py-24 bg-white border-t border-gray-200">
                <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="flex flex-wrap gap-8 mb-12 border-b border-gray-300">
                        <button
                            onClick={() => setActiveTab('how-to-use')}
                            className={`pb-4 text-base sm:text-lg font-normal tracking-wide transition-all duration-300 ${
                                activeTab === 'how-to-use'
                                    ? 'text-gray-900 border-b-2 border-gray-900'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            How to Use
                        </button>
                        <button
                            onClick={() => setActiveTab('ingredients')}
                            className={`pb-4 text-base sm:text-lg font-normal tracking-wide transition-all duration-300 ${
                                activeTab === 'ingredients'
                                    ? 'text-gray-900 border-b-2 border-gray-900'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            Full Ingredients
                        </button>
                        <button
                            onClick={() => setActiveTab('reviews')}
                            className={`pb-4 text-base sm:text-lg font-normal tracking-wide transition-all duration-300 ${
                                activeTab === 'reviews'
                                    ? 'text-gray-900 border-b-2 border-gray-900'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            Reviews
                        </button>
                    </div>

                    <div className="min-h-[300px] animate-fade-in">
                        {activeTab === 'how-to-use' && (
                            <div className="text-lg sm:text-xl text-gray-700 font-normal leading-relaxed space-y-6">
                                <p>
                                    Apply a small amount to clean skin in the morning or evening. Gently massage
                                    into the face and neck using upward motions. Allow the product to fully absorb
                                    before applying additional skincare products or makeup.
                                </p>
                                <p>
                                    For best results, use as part of your daily skincare routine. Begin with
                                    patch testing on a small area of skin to ensure compatibility.
                                </p>
                            </div>
                        )}

                        {activeTab === 'ingredients' && (
                            <div className="text-lg sm:text-xl text-gray-700 font-normal leading-relaxed">
                                <p className="mb-6">
                                    Aqua (Water), Glycerin, SodiumHyaluronate, Niacinamide, Ascorbic Acid (Vitamin C),
                                    Tocopherol (Vitamin E), Allantoin, Aloe Barbadensis Leaf Extract, Chamomilla Recutita
                                    (Matricaria) Flower Extract, Citric Acid, Sodium Hydroxide, Phenoxyethanol, Ethylhexylglycerin.
                                </p>
                                <p className="text-sm text-gray-500 font-normal">
                                    *Full ingredient list may vary. Please check product packaging for the most current information.
                                </p>
                            </div>
                        )}

                        {activeTab === 'reviews' && (
                            <div className="space-y-12">
                                <div className="text-lg sm:text-xl text-gray-700 font-normal leading-relaxed">
                                    <div className="mb-6">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="flex text-yellow-400">
                                                {'★'.repeat(5)}
                                            </div>
                                            <span className="font-normal text-gray-900">Sarah M.</span>
                                        </div>
                                        <p className="italic">
                                            "This product has completely transformed my skin! I've been using it for
                                            three weeks and already see visible improvements in brightness and texture."
                                        </p>
                                    </div>
                                </div>

                                {/* Before/After Slider */}
                                <div className="mt-12">
                                    <h3 className="text-2xl sm:text-3xl font-normal text-gray-900 mb-8">Before & After</h3>
                                    <div className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] bg-gray-100 rounded-lg overflow-hidden border border-gray-200 shadow-md">
                                        <div className="absolute inset-0 flex">
                                            <div className="w-1/2 relative">
                                                <img
                                                    src="https://placehold.co/800x1200/F5E6F0/FFF?text=Before"
                                                    alt="Before"
                                                    className="w-full h-full object-cover"
                                                />
                                                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-normal tracking-wide shadow-lg">
                                                    Before
                                                </div>
                                            </div>
                                            <div className="w-1/2 relative border-l-4 border-gray-900">
                                                <img
                                                    src="https://placehold.co/800x1200/FBCFE8/FFF?text=After"
                                                    alt="After"
                                                    className="w-full h-full object-cover"
                                                />
                                                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-normal tracking-wide shadow-lg">
                                                    After
                                                </div>
                                            </div>
                                        </div>
                                        <input
                                            type="range"
                                            min="0"
                                            max="100"
                                            defaultValue="50"
                                            className="absolute top-1/2 left-0 right-0 z-10 w-full h-2 bg-transparent cursor-pointer appearance-none opacity-0 hover:opacity-100 transition-opacity duration-300"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}