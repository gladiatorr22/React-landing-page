import React from 'react'

export default function OurStory() {
    return (
        <div className="w-full bg-white min-h-screen">
            {/* Hero Section */}
            <section className="relative py-24 sm:py-32 md:py-40 lg:py-48 overflow-hidden bg-gray-50 border-b border-gray-200">
                <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-gray-900 mb-6 sm:mb-8 animate-fade-in">
                        Our Story
                    </h1>
                    <p className="text-xl sm:text-2xl md:text-3xl font-light text-gray-700 max-w-3xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        Born from a simple belief: skincare should be pure, effective, and beautifully simple
                    </p>
                </div>
            </section>

            {/* Main Content Section */}
            <section className="py-20 sm:py-28 md:py-36 lg:py-40">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 sm:gap-20 lg:gap-24 items-center mb-24 sm:mb-32">
                        {/* Image Section */}
                        <div className="animate-slide-in-left order-2 lg:order-1">
                            <div className="relative">
                                <div className="relative aspect-[4/5] rounded-lg overflow-hidden bg-gray-100 border border-gray-200 shadow-lg">
                                    <img
                                        src="https://placehold.co/800x1000/F5F5F5/333?text=Our+Journey"
                                        alt="Our journey"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                        
                        {/* Content Section */}
                        <div className="animate-slide-in-right order-1 lg:order-2">
                            <h2 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-gray-900 mb-6 sm:mb-8">
                                The Beginning
                            </h2>
                            <div className="space-y-6 text-lg sm:text-xl text-gray-700 font-light leading-relaxed">
                                <p>
                                    It started with a question: why should skincare be complicated? In a world filled
                                    with endless options and confusing ingredients, we set out to create something different—
                                    something pure, honest, and beautifully simple.
                                </p>
                                <p>
                                    Every product is thoughtfully crafted with nature's finest ingredients, carefully
                                    selected for their proven benefits. We believe in transparency, sustainability, and
                                    the power of simplicity.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Values Section */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-16 mb-24 sm:mb-32">
                        {[
                            {
                                title: "Pure Ingredients",
                                description: "We source only the finest natural ingredients, free from harmful chemicals and unnecessary additives."
                            },
                            {
                                title: "Sustainable Beauty",
                                description: "Our commitment extends beyond your skin to the planet we all share. Every product is thoughtfully packaged."
                            },
                            {
                                title: "Simple Routine",
                                description: "Skincare shouldn't be overwhelming. We design products that work together seamlessly."
                            }
                        ].map((value, index) => (
                            <div
                                key={value.title}
                                className="p-8 sm:p-10 bg-white rounded-lg border border-gray-200 shadow-md hover:shadow-xl transition-all duration-500 animate-fade-in hover:-translate-y-2"
                                style={{ animationDelay: `${index * 0.15}s` }}
                            >
                                <div className="w-16 h-16 rounded-lg bg-gray-100 mb-6 flex items-center justify-center border border-gray-200">
                                    <div className="w-8 h-8 rounded-full bg-gray-200"></div>
                                </div>
                                <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-gray-900 mb-4">
                                    {value.title}
                                </h3>
                                <p className="text-base sm:text-lg text-gray-700 font-light leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Mission Statement */}
                    <div className="text-center max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: '0.6s' }}>
                        <div className="relative py-16 sm:py-20 md:py-24 px-8 sm:px-12 rounded-lg bg-white border border-gray-200 shadow-md">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                <div className="w-24 h-24 rounded-full bg-gray-900 flex items-center justify-center shadow-lg">
                                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </div>
                            </div>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-gray-900 mb-6 sm:mb-8 mt-8">
                                Our Promise
                            </h2>
                            <p className="text-xl sm:text-2xl md:text-3xl font-light text-gray-700 leading-relaxed italic">
                                "To create skincare products that celebrate your natural beauty, respect your skin,
                                and honor the planet we call home."
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
