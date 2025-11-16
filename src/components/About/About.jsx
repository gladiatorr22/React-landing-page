import React from 'react'

export default function About() {
    return (
        <div className="w-full bg-white py-8 sm:py-12 md:py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-8 md:gap-12 lg:flex-row lg:items-center lg:gap-16">
                    {/* Image Section */}
                    <div className="w-full lg:w-5/12 flex justify-center lg:justify-start order-2 lg:order-1">
                        <div className="w-full max-w-md lg:max-w-none">
                            <img
                                className="w-full h-auto rounded-lg shadow-lg"
                                src="https://tailus.io/sources/blocks/left-image/preview/images/startup.png"
                                alt="About us"
                            />
                        </div>
                    </div>
                    
                    {/* Content Section */}
                    <div className="w-full lg:w-7/12 order-1 lg:order-2">
                        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl lg:text-5xl mb-4 sm:mb-6">
                            React development is carried out by passionate developers
                        </h2>
                        <div className="space-y-4 sm:space-y-5 md:space-y-6">
                            <p className="text-base text-gray-600 sm:text-lg md:text-xl leading-relaxed">
                                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eum omnis voluptatem
                                accusantium nemo perspiciatis delectus atque autem! Voluptatum tenetur beatae unde
                                aperiam, repellat expedita consequatur! Officiis id consequatur atque doloremque!
                            </p>
                            <p className="text-base text-gray-600 sm:text-lg md:text-xl leading-relaxed">
                                Nobis minus voluptatibus pariatur dignissimos libero quaerat iure expedita at?
                                Asperiores nemo possimus nesciunt dicta veniam aspernatur quam mollitia.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

