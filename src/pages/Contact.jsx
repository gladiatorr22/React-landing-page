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
        <div className="w-full bg-white min-h-screen">
            {/* Hero Section */}
            <section className="relative py-24 sm:py-32 md:py-40 lg:py-48 overflow-hidden bg-gray-50 border-b border-gray-200">
                <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-gray-900 mb-6 sm:mb-8 animate-fade-in">
                        Get in Touch
                    </h1>
                    <p className="text-xl sm:text-2xl md:text-3xl font-light text-gray-700 max-w-3xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                    </p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-20 sm:py-28 md:py-36 lg:py-40">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 sm:gap-20 lg:gap-24">
                        {/* Contact Information */}
                        <div className="animate-slide-in-left">
                            <div className="p-8 sm:p-12 bg-white rounded-lg border border-gray-200 shadow-md h-full">
                                <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-gray-900 mb-8 sm:mb-10">
                                    Let's Connect
                                </h2>
                                <p className="text-lg sm:text-xl text-gray-700 font-light mb-10 sm:mb-12 leading-relaxed">
                                    Have a question about our products? Need skincare advice? Or just want to say hello?
                                    We're here for you.
                                </p>

                                <div className="space-y-8 sm:space-y-10">
                                    {/* Address */}
                                    <div className="flex items-start group">
                                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                                            <svg
                                                className="w-6 h-6 text-gray-900"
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
                                            <h3 className="text-sm font-light tracking-wide uppercase text-gray-500 mb-2">
                                                Address
                                            </h3>
                                            <p className="text-lg font-light text-gray-900">
                                                123 Beauty Avenue<br />
                                                Suite 456<br />
                                                New York, NY 10001
                                            </p>
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div className="flex items-start group">
                                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                                            <svg
                                                className="w-6 h-6 text-gray-900"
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
                                            <h3 className="text-sm font-light tracking-wide uppercase text-gray-500 mb-2">
                                                Phone
                                            </h3>
                                            <p className="text-lg font-light text-gray-900">
                                                +1 (555) 123-4567
                                            </p>
                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div className="flex items-start group">
                                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                                            <svg
                                                className="w-6 h-6 text-gray-900"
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
                                            <h3 className="text-sm font-light tracking-wide uppercase text-gray-500 mb-2">
                                                Email
                                            </h3>
                                            <a href="mailto:hello@radiance.com" className="text-lg font-light text-gray-900 hover:text-gray-700 transition-colors duration-300">
                                                hello@radiance.com
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Social Links */}
                                <div className="mt-12 sm:mt-16 pt-8 sm:pt-10 border-t border-gray-200">
                                    <h3 className="text-sm font-light tracking-wide uppercase text-gray-500 mb-6">
                                        Follow Us
                                    </h3>
                                    <div className="flex space-x-4">
                                        {['Instagram', 'TikTok', 'Pinterest'].map((social) => (
                                            <a
                                                key={social}
                                                href="#"
                                                className="w-12 h-12 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-700 hover:text-gray-900 hover:scale-110 transition-all duration-300"
                                            >
                                                <span className="text-sm font-light">{social[0]}</span>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="animate-slide-in-right">
                            <form onSubmit={handleSubmit} className="p-8 sm:p-12 bg-white rounded-lg border border-gray-200 shadow-md h-full">
                                <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-gray-900 mb-8 sm:mb-10">
                                    Send a Message
                                </h2>
                                
                                <div className="space-y-6 sm:space-y-8">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-light tracking-wide uppercase text-gray-500 mb-3">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            id="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full px-6 py-4 bg-white border border-gray-300 rounded-lg text-gray-900 font-light placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 transition-all duration-300"
                                            placeholder="Your name"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-sm font-light tracking-wide uppercase text-gray-500 mb-3">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            id="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-6 py-4 bg-white border border-gray-300 rounded-lg text-gray-900 font-light placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 transition-all duration-300"
                                            placeholder="your.email@example.com"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-light tracking-wide uppercase text-gray-500 mb-3">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            id="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-6 py-4 bg-white border border-gray-300 rounded-lg text-gray-900 font-light placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 transition-all duration-300"
                                            placeholder="+1 (555) 123-4567"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-light tracking-wide uppercase text-gray-500 mb-3">
                                            Message
                                        </label>
                                        <textarea
                                            name="message"
                                            id="message"
                                            rows="6"
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="w-full px-6 py-4 bg-white/80 border border-purple-200/50 rounded-xl text-gray-900 font-light placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-300 transition-all duration-300 resize-none"
                                            placeholder="Tell us what's on your mind..."
                                            required
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full px-8 py-5 bg-gray-900 hover:bg-gray-800 text-white font-light tracking-wide rounded-lg transition-all duration-300 text-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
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
