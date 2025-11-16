import React from 'react'

export default function OurStory() {
    return (
        <div className="w-full bg-white min-h-screen">
            {/* Hero Section with AI-Generated Image Background - Different Dimensions */}
            <section className="relative py-32 sm:py-40 md:py-48 lg:py-56 overflow-hidden min-h-[85vh] flex items-center justify-center">
                {/* Background Image - Minimalist Portrait with Glowing Light */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://i0.wp.com/picjumbo.com/wp-content/uploads/minimalist-portrait-of-a-woman-with-glowing-light-behind-her-free-image.jpeg?w=2210&quality=70"
                        alt="Our Story Background"
                        className="w-full h-full object-cover object-center"
                    />
                    {/* Darker overlay for better text contrast */}
                    <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 via-gray-800/40 to-gray-900/50"></div>
                    {/* Soft pastel overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-b from-purple-200/30 via-pink-100/20 to-rose-200/30"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-100/15 via-transparent to-pink-100/15"></div>
                </div>
                
                {/* Hero Content - Centered like Home Page */}
                <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center animate-fade-in">
                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-white mb-6 sm:mb-8 drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)] animate-slide-up">
                        Our Story
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl font-light text-white max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_6px_rgba(0,0,0,0.25)] animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        Born from a simple belief: skincare should be pure, effective, and beautifully simple
                    </p>
                </div>
            </section>

            {/* Main Content Section - Asymmetrical Layout */}
            <section className="py-24 sm:py-32 md:py-40 lg:py-48 bg-gradient-to-br from-amber-50/30 via-rose-50/20 to-purple-50/30">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    {/* The Beginning Section - Subtle Gradient Background, No Image */}
                    <div className="max-w-4xl mx-auto mb-32 sm:mb-40">
                        <div className="animate-fade-in">
                            <h2 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-gray-900 mb-8 sm:mb-10 text-center">
                                The Beginning
                            </h2>
                            <div className="p-12 sm:p-16 lg:p-20 rounded-2xl bg-gradient-to-br from-purple-50/50 via-pink-50/40 to-rose-50/50 backdrop-blur-sm border border-purple-100/30 shadow-lg">
                                <div className="space-y-6 text-lg sm:text-xl text-gray-800 font-light leading-relaxed">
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
                    </div>

                    {/* Values Section - Vertical Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-14 mb-32 sm:mb-40">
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
                                className="p-10 sm:p-12 bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-amber-200/30 shadow-lg hover:shadow-2xl transition-all duration-500 animate-fade-in hover:-translate-y-3"
                                style={{ animationDelay: `${index * 0.15}s` }}
                            >
                                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-200 to-rose-200 mb-8 flex items-center justify-center border-2 border-amber-300/50">
                                    <div className="w-10 h-10 rounded-full bg-white/80"></div>
                                </div>
                                <h3 className="text-3xl sm:text-4xl font-normal tracking-tight text-gray-900 mb-6">
                                    {value.title}
                                </h3>
                                <p className="text-base sm:text-lg text-gray-800 font-light leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Mission Statement - Centered with Elegant Design */}
                    <div className="text-center max-w-5xl mx-auto animate-fade-in" style={{ animationDelay: '0.6s' }}>
                        <div className="relative py-20 sm:py-24 md:py-32 px-10 sm:px-16 rounded-3xl bg-gradient-to-br from-amber-100/70 via-rose-100/50 to-purple-100/70 backdrop-blur-sm border-2 border-amber-200/40 shadow-xl">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center shadow-2xl border-4 border-white">
                                    <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </div>
                            </div>
                            <h2 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-gray-900 mb-8 sm:mb-10 mt-12">
                                Our Promise
                            </h2>
                            <p className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-800 leading-relaxed italic">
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
