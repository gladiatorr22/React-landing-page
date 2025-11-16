import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
    return (
        <div className="w-full mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg mb-8 sm:mb-12 md:mb-16">
                <div className="relative z-10 px-4 py-12 sm:px-6 sm:py-16 md:py-20 lg:px-8">
                    <div className="flex flex-col items-center lg:flex-row lg:justify-between lg:items-center">
                        {/* Content */}
                        <div className="w-full max-w-xl text-center lg:text-left mb-8 lg:mb-0 space-y-6 sm:space-y-8">
                            <h1 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:text-6xl text-gray-900">
                                Download Now
                                <span className="block mt-2 sm:mt-3">Lorem Ipsum</span>
                            </h1>
                            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-md mx-auto lg:mx-0">
                                Get started with our amazing product today
                            </p>
                            <div className="flex justify-center lg:justify-start">
                                <Link
                                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-medium text-white bg-orange-700 rounded-lg hover:bg-orange-800 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 transition-colors duration-200 sm:px-8 sm:py-3.5 sm:text-lg"
                                    to="/"
                                >
                                    <svg
                                        className="w-5 h-5 sm:w-6 sm:h-6"
                                        fill="white"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M1.571 23.664l10.531-10.501 3.712 3.701-12.519 6.941c-.476.264-1.059.26-1.532-.011l-.192-.13zm9.469-11.56l-10.04 10.011v-20.022l10.04 10.011zm6.274-4.137l4.905 2.719c.482.268.781.77.781 1.314s-.299 1.046-.781 1.314l-5.039 2.793-4.015-4.003 4.149-4.137zm-15.854-7.534c.09-.087.191-.163.303-.227.473-.271 1.056-.275 1.532-.011l12.653 7.015-3.846 3.835-10.642-10.612z" />
                                    </svg>
                                    <span>Download now</span>
                                </Link>
                            </div>
                        </div>

                        {/* Image */}
                        <div className="w-full flex justify-center lg:justify-end lg:w-auto">
                            <img 
                                className="w-48 h-auto sm:w-64 md:w-80 lg:w-96 max-w-full" 
                                src="https://i.ibb.co/5BCcDYB/Remote2.png" 
                                alt="Product showcase" 
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Secondary Image Section */}
            <section className="flex flex-col items-center py-8 sm:py-12 md:py-16">
                <div className="w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl">
                    <img 
                        className="w-full h-auto" 
                        src="https://i.ibb.co/2M7rtLk/Remote1.png" 
                        alt="Product feature" 
                    />
                </div>
                <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium text-gray-900 mt-8 sm:mt-10 md:mt-12 px-4">
                    Lorem Ipsum Yojo
                </h2>
            </section>
        </div>
    );
}