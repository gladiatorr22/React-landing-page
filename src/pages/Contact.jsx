import React, { useState } from 'react'

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        // Handle form submission
        console.log('Form submitted:', formData)
    }

    return (
        <div className="w-full bg-gray-50 min-h-screen">
            {/* Hero Section with Futuristic 3D Pastel Background */}
            <section className="relative py-24 sm:py-32 md:py-40 lg:py-48 overflow-hidden min-h-[70vh] flex items-center justify-center">
                {/* Futuristic 3D Pastel Background */}
                <div className="absolute inset-0 z-0">
                    {/* 3D Geometric Shapes with Pastel Colors */}
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-100 via-pink-50 to-rose-100">
                        {/* 3D Floating Shapes */}
                        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-purple-200/60 to-pink-200/60 rounded-full blur-3xl transform rotate-45"></div>
                        <div className="absolute top-40 right-20 w-80 h-80 bg-gradient-to-br from-pink-200/50 to-rose-200/50 rounded-full blur-3xl transform -rotate-12"></div>
                        <div className="absolute bottom-20 left-1/4 w-72 h-72 bg-gradient-to-br from-rose-200/60 to-purple-200/60 rounded-full blur-3xl transform rotate-45"></div>
                        <div className="absolute bottom-40 right-1/3 w-96 h-96 bg-gradient-to-br from-purple-300/40 to-pink-300/40 rounded-full blur-3xl transform -rotate-45"></div>
                        
                        {/* 3D Geometric Patterns */}
                        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
                            <defs>
                                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" style={{stopColor: '#E9D5FF', stopOpacity: 0.6}} />
                                    <stop offset="50%" style={{stopColor: '#FCE7F3', stopOpacity: 0.4}} />
                                    <stop offset="100%" style={{stopColor: '#FBCFE8', stopOpacity: 0.6}} />
                                </linearGradient>
                            </defs>
                            {/* 3D Cube Pattern */}
                            <g transform="translate(100, 100)">
                                <polygon points="0,0 100,50 100,150 0,100" fill="url(#grad1)" opacity="0.3" />
                                <polygon points="100,50 200,0 200,100 100,150" fill="url(#grad1)" opacity="0.2" />
                                <polygon points="0,100 100,150 200,100 100,50" fill="url(#grad1)" opacity="0.25" />
                            </g>
                            <g transform="translate(400, 200)">
                                <polygon points="0,0 100,50 100,150 0,100" fill="url(#grad1)" opacity="0.3" />
                                <polygon points="100,50 200,0 200,100 100,150" fill="url(#grad1)" opacity="0.2" />
                                <polygon points="0,100 100,150 200,100 100,50" fill="url(#grad1)" opacity="0.25" />
                            </g>
                            <g transform="translate(700, 100)">
                                <polygon points="0,0 100,50 100,150 0,100" fill="url(#grad1)" opacity="0.3" />
                                <polygon points="100,50 200,0 200,100 100,150" fill="url(#grad1)" opacity="0.2" />
                                <polygon points="0,100 100,150 200,100 100,50" fill="url(#grad1)" opacity="0.25" />
                            </g>
                            <g transform="translate(1000, 300)">
                                <polygon points="0,0 100,50 100,150 0,100" fill="url(#grad1)" opacity="0.3" />
                                <polygon points="100,50 200,0 200,100 100,150" fill="url(#grad1)" opacity="0.2" />
                                <polygon points="0,100 100,150 200,100 100,50" fill="url(#grad1)" opacity="0.25" />
                            </g>
                        </svg>
                        
                        {/* Additional 3D Depth Layers */}
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-200/20 via-transparent to-pink-200/20"></div>
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-100/10 to-rose-200/20"></div>
                    </div>
                </div>
                
                {/* Hero Content - Centered like Home Page */}
                <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center animate-fade-in">
                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-gray-900 mb-6 sm:mb-8 animate-slide-up">
                        Get in Touch
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl font-light text-gray-700 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                    </p>
                </div>
            </section>

            {/* Contact Section - Modern Grid Layout */}
            <section className="py-16 sm:py-20 md:py-24 lg:py-32 bg-white">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 sm:gap-16 lg:gap-20">
                        {/* Contact Information - Left Column */}
                        <div className="lg:col-span-1 animate-slide-in-left">
                            <div className="space-y-10 sm:space-y-12">
                                <div>
                                    <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-gray-900 mb-8">
                                        Let's Connect
                                    </h2>
                                    <p className="text-base sm:text-lg font-light text-gray-700 leading-relaxed">
                                        Have a question about our products? Need skincare advice? Or just want to say hello?
                                        We're here for you.
                                    </p>
                                </div>

                                <div className="space-y-8">
                                    {/* Address */}
                                    <div className="group">
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center mr-4 group-hover:from-purple-200 group-hover:to-pink-200 transition-all duration-300">
                                                <svg
                                                    className="w-5 h-5 text-gray-700"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth={1.5}
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                                                    />
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                                                    />
                                                </svg>
                                            </div>
                                            <div>
                                                <h3 className="text-xs font-light tracking-widest uppercase text-gray-500 mb-2">
                                                    Address
                                                </h3>
                                                <p className="text-base font-light text-gray-900 leading-relaxed">
                                                    123 Beauty Avenue<br />
                                                    Suite 456<br />
                                                    New York, NY 10001
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div className="group">
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center mr-4 group-hover:from-pink-200 group-hover:to-rose-200 transition-all duration-300">
                                                <svg
                                                    className="w-5 h-5 text-gray-700"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth={1.5}
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                                                    />
                                                </svg>
                                            </div>
                                            <div>
                                                <h3 className="text-xs font-light tracking-widest uppercase text-gray-500 mb-2">
                                                    Phone
                                                </h3>
                                                <p className="text-base font-light text-gray-900">
                                                    +1 (555) 123-4567
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div className="group">
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-rose-100 to-purple-100 flex items-center justify-center mr-4 group-hover:from-rose-200 group-hover:to-purple-200 transition-all duration-300">
                                                <svg
                                                    className="w-5 h-5 text-gray-700"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth={1.5}
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                                                    />
                                                </svg>
                                            </div>
                                            <div>
                                                <h3 className="text-xs font-light tracking-widest uppercase text-gray-500 mb-2">
                                                    Email
                                                </h3>
                                                <a href="mailto:hello@radiance.com" className="text-base font-light text-gray-900 hover:text-gray-700 transition-colors duration-300">
                                                    hello@radiance.com
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Social Links */}
                                <div className="pt-8 border-t border-gray-200">
                                    <h3 className="text-xs font-light tracking-widest uppercase text-gray-500 mb-6">
                                        Follow Us
                                    </h3>
                                    <div className="flex space-x-3">
                                        {['Instagram', 'TikTok', 'Pinterest'].map((social) => (
                                            <a
                                                key={social}
                                                href="#"
                                                className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center text-gray-700 hover:text-gray-900 hover:from-purple-200 hover:to-pink-200 transition-all duration-300"
                                            >
                                                <span className="text-xs font-light">{social[0]}</span>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form - Right Columns */}
                        <div className="lg:col-span-2 animate-slide-in-right">
                            <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-8 sm:p-12 shadow-sm">
                                <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-gray-900 mb-10 sm:mb-12">
                                    Send a Message
                                </h2>
                                
                                <div className="space-y-6 sm:space-y-8">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-xs font-light tracking-widest uppercase text-gray-600 mb-3">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                id="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="w-full px-5 py-4 bg-white border border-gray-300 rounded-lg text-gray-900 font-light placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 transition-all duration-300"
                                                placeholder="Your name"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-xs font-light tracking-widest uppercase text-gray-600 mb-3">
                                                Email
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                id="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="w-full px-5 py-4 bg-white border border-gray-300 rounded-lg text-gray-900 font-light placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 transition-all duration-300"
                                                placeholder="your.email@example.com"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="block text-xs font-light tracking-widest uppercase text-gray-600 mb-3">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            id="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-5 py-4 bg-white border border-gray-300 rounded-lg text-gray-900 font-light placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 transition-all duration-300"
                                            placeholder="+1 (555) 123-4567"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-xs font-light tracking-widest uppercase text-gray-600 mb-3">
                                            Message
                                        </label>
                                        <textarea
                                            name="message"
                                            id="message"
                                            rows="6"
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="w-full px-5 py-4 bg-white border border-gray-300 rounded-lg text-gray-900 font-light placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 transition-all duration-300 resize-none"
                                            placeholder="Tell us what's on your mind..."
                                            required
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full sm:w-auto px-10 py-5 bg-gray-900 hover:bg-gray-800 text-white font-light tracking-wide rounded-lg transition-all duration-300 text-base sm:text-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                                    >
                                        Send Message
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
