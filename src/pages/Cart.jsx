import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { mockProducts } from '../data/mockProducts'

export default function Cart() {
    // Mock cart items
    const [cartItems, setCartItems] = useState([
        { ...mockProducts[0], quantity: 2 },
        { ...mockProducts[1], quantity: 1 },
    ])

    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const shipping = subtotal > 50 ? 0 : 5.99
    const total = subtotal + shipping

    const updateQuantity = (id, delta) => {
        setCartItems(items =>
            items.map(item =>
                item.id === id
                    ? { ...item, quantity: Math.max(1, item.quantity + delta) }
                    : item
            )
        )
    }

    const removeItem = (id) => {
        setCartItems(items => items.filter(item => item.id !== id))
    }

    return (
        <div className="w-full bg-white py-8 sm:py-12 md:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-gray-900 mb-8 sm:mb-10">
                    Your Cart
                </h1>

                {cartItems.length === 0 ? (
                    <div className="text-center py-12 sm:py-16">
                        <p className="text-lg sm:text-xl text-gray-700 mb-6 font-normal">Your cart is empty</p>
                        <Link
                            to="/products"
                            className="inline-block px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white font-medium tracking-wide transition-all duration-300"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
                        {/* Left Column - Cart Items */}
                        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
                            {cartItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex flex-col sm:flex-row gap-4 sm:gap-6 p-4 sm:p-6 border border-gray-200 rounded-lg bg-white"
                                >
                                    {/* Product Image */}
                                    <div className="w-full sm:w-24 md:w-32 flex-shrink-0">
                                        <img
                                            src={item.imageUrl}
                                            alt={item.name}
                                            className="w-full h-auto sm:h-24 md:h-32 object-cover rounded-lg"
                                        />
                                    </div>

                                    {/* Product Info */}
                                    <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                        <div className="flex-1">
                                            <h3 className="text-base sm:text-lg font-normal tracking-tight text-gray-900 mb-1 sm:mb-2">
                                                {item.name}
                                            </h3>
                                            <p className="text-base sm:text-lg font-normal text-gray-700 mb-3 sm:mb-0">
                                                ${item.price.toFixed(2)}
                                            </p>
                                        </div>

                                        {/* Quantity Controls */}
                                        <div className="flex items-center gap-4 sm:gap-6">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => updateQuantity(item.id, -1)}
                                                    className="w-8 h-8 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors duration-200"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                                    </svg>
                                                </button>
                                                <span className="w-8 text-center text-base font-medium">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, 1)}
                                                    className="w-8 h-8 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors duration-200"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                                    </svg>
                                                </button>
                                            </div>
                                            
                                            {/* Remove Button */}
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="text-sm text-red-600 hover:text-red-700 font-medium transition-colors duration-200"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Right Column - Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-24 p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
                                <h2 className="text-xl sm:text-2xl font-normal tracking-tight text-gray-900 mb-6">
                                    Order Summary
                                </h2>

                                <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                                    <div className="flex justify-between text-base sm:text-lg text-gray-700 font-normal">
                                        <span>Subtotal</span>
                                        <span className="font-medium">${subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-base sm:text-lg text-gray-700 font-normal">
                                        <span>Shipping</span>
                                        <span className="font-medium">
                                            {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex justify-between text-lg sm:text-xl font-medium text-gray-900 mb-6">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>

                                <button className="w-full px-6 py-3 sm:py-4 bg-gray-900 hover:bg-gray-800 text-white font-medium tracking-wide transition-all duration-300 text-base sm:text-lg mb-4">
                                    Checkout
                                </button>

                                <Link
                                    to="/products"
                                    className="block w-full text-center px-6 py-3 text-base sm:text-lg font-normal text-gray-700 hover:text-gray-900 transition-colors duration-300"
                                >
                                    Continue Shopping
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}