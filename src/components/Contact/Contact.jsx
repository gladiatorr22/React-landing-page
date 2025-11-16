export default function Contact() {
    return (
        <div className="w-full bg-white py-8 sm:py-12 md:py-16 lg:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:gap-12 lg:grid-cols-2">
                    {/* Contact Information */}
                    <div className="w-full p-6 sm:p-8 bg-gray-50 rounded-lg shadow-sm">
                        <h1 className="text-2xl sm:text-3xl md:text-4xl text-gray-900 font-bold tracking-tight mb-2 sm:mb-4">
                            Get in touch:
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl font-medium text-gray-600 mb-6 sm:mb-8">
                            Fill in the form to start a conversation
                        </p>

                        <div className="space-y-6 sm:space-y-8">
                            {/* Address */}
                            <div className="flex items-start text-gray-600">
                                <div className="flex-shrink-0">
                                    <svg
                                        className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-gray-500 mt-1"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.5"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="1.5"
                                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                        />
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="1.5"
                                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                        />
                                    </svg>
                                </div>
                                <div className="ml-4 text-sm sm:text-base md:text-lg tracking-wide font-semibold">
                                    Acme Inc, Street, State, Postal Code
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex items-start text-gray-600">
                                <div className="flex-shrink-0">
                                    <svg
                                        className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-gray-500 mt-1"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.5"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="1.5"
                                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                        />
                                    </svg>
                                </div>
                                <div className="ml-4 text-sm sm:text-base md:text-lg tracking-wide font-semibold">
                                    +44 1234567890
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex items-start text-gray-600">
                                <div className="flex-shrink-0">
                                    <svg
                                        className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-gray-500 mt-1"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.5"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="1.5"
                                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                        />
                                    </svg>
                                </div>
                                <div className="ml-4 text-sm sm:text-base md:text-lg tracking-wide font-semibold">
                                    info@acme.org
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form className="w-full p-6 sm:p-8 flex flex-col justify-center bg-white rounded-lg shadow-sm">
                        <div className="flex flex-col mb-4 sm:mb-5">
                            <label htmlFor="name" className="sr-only">
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                id="name"
                                placeholder="Full Name"
                                className="w-full py-3 px-4 rounded-lg bg-white border border-gray-300 text-gray-800 font-medium placeholder-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-300 transition-colors duration-200 text-sm sm:text-base"
                                required
                            />
                        </div>

                        <div className="flex flex-col mb-4 sm:mb-5">
                            <label htmlFor="email" className="sr-only">
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                id="email"
                                placeholder="Email"
                                className="w-full py-3 px-4 rounded-lg bg-white border border-gray-300 text-gray-800 font-medium placeholder-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-300 transition-colors duration-200 text-sm sm:text-base"
                                required
                            />
                        </div>

                        <div className="flex flex-col mb-4 sm:mb-6">
                            <label htmlFor="tel" className="sr-only">
                                Phone Number
                            </label>
                            <input
                                type="tel"
                                name="tel"
                                id="tel"
                                placeholder="Telephone Number"
                                className="w-full py-3 px-4 rounded-lg bg-white border border-gray-300 text-gray-800 font-medium placeholder-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-300 transition-colors duration-200 text-sm sm:text-base"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full sm:w-auto px-6 py-3 sm:py-3.5 bg-orange-700 hover:bg-orange-800 text-white font-bold rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 text-sm sm:text-base md:w-32"
                        >
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
