export default function ProductFilter() {
    return (
        <div className="w-full lg:w-1/4 mb-8 lg:mb-0">
            <h2 className="text-xl sm:text-2xl font-normal tracking-tight text-gray-900 mb-8 sm:mb-10">Filters</h2>
      
      <div className="space-y-6">
        {/* Skin Type */}
        <details className="group" open>
          <summary className="cursor-pointer text-sm font-light tracking-wide uppercase text-gray-900 mb-4 flex items-center justify-between">
            Skin Type
            <svg className="h-5 w-5 text-gray-500 transform transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <div className="mt-3 space-y-2">
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900 transition-all duration-300" />
              <span className="ml-3 text-sm font-light text-gray-700 hover:text-gray-900 transition-colors duration-300">Oily</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900 transition-all duration-300" />
              <span className="ml-3 text-sm font-light text-gray-700 hover:text-gray-900 transition-colors duration-300">Dry</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900 transition-all duration-300" />
              <span className="ml-3 text-sm font-light text-gray-700 hover:text-gray-900 transition-colors duration-300">Combination</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900 transition-all duration-300" />
              <span className="ml-3 text-sm font-light text-gray-700 hover:text-gray-900 transition-colors duration-300">Sensitive</span>
            </label>
          </div>
        </details>

        {/* Concern */}
        <details className="group" open>
          <summary className="cursor-pointer text-sm font-light tracking-wide uppercase text-gray-900 mb-4 flex items-center justify-between">
            Concern
            <svg className="h-5 w-5 text-gray-500 transform transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <div className="mt-3 space-y-2">
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900 transition-all duration-300" />
              <span className="ml-3 text-sm font-light text-gray-700 hover:text-gray-900 transition-colors duration-300">Acne</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900 transition-all duration-300" />
              <span className="ml-3 text-sm font-light text-gray-700 hover:text-gray-900 transition-colors duration-300">Anti-Aging</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900 transition-all duration-300" />
              <span className="ml-3 text-sm font-light text-gray-700 hover:text-gray-900 transition-colors duration-300">Redness</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900 transition-all duration-300" />
              <span className="ml-3 text-sm font-light text-gray-700 hover:text-gray-900 transition-colors duration-300">Hydration</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900 transition-all duration-300" />
              <span className="ml-3 text-sm font-light text-gray-700 hover:text-gray-900 transition-colors duration-300">Brightening</span>
            </label>
          </div>
        </details>

        {/* Product Type */}
        <details className="group" open>
          <summary className="cursor-pointer text-sm font-light tracking-wide uppercase text-gray-900 mb-4 flex items-center justify-between">
            Product Type
            <svg className="h-5 w-5 text-gray-500 transform transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <div className="mt-3 space-y-2">
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900 transition-all duration-300" />
              <span className="ml-3 text-sm font-light text-gray-700 hover:text-gray-900 transition-colors duration-300">Serum</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900 transition-all duration-300" />
              <span className="ml-3 text-sm font-light text-gray-700 hover:text-gray-900 transition-colors duration-300">Moisturizer</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900 transition-all duration-300" />
              <span className="ml-3 text-sm font-light text-gray-700 hover:text-gray-900 transition-colors duration-300">Mask</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900 transition-all duration-300" />
              <span className="ml-3 text-sm font-light text-gray-700 hover:text-gray-900 transition-colors duration-300">Cleanser</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900 transition-all duration-300" />
              <span className="ml-3 text-sm font-light text-gray-700 hover:text-gray-900 transition-colors duration-300">Toner</span>
            </label>
          </div>
        </details>

        {/* Exclude Ingredients */}
        <details className="group">
          <summary className="cursor-pointer text-sm font-light tracking-wide uppercase text-gray-900 mb-4 flex items-center justify-between">
            Exclude Ingredients
            <svg className="h-5 w-5 text-gray-500 transform transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <div className="mt-3 space-y-2">
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900 transition-all duration-300" />
              <span className="ml-3 text-sm font-light text-gray-700 hover:text-gray-900 transition-colors duration-300">Fragrance</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900 transition-all duration-300" />
              <span className="ml-3 text-sm font-light text-gray-700 hover:text-gray-900 transition-colors duration-300">Parabens</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900 transition-all duration-300" />
              <span className="ml-3 text-sm font-light text-gray-700 hover:text-gray-900 transition-colors duration-300">Sulfates</span>
            </label>
          </div>
        </details>
      </div>

      {/* Filter Buttons */}
      <div className="mt-10 space-y-3">
        <button className="w-full px-6 py-4 bg-gray-900 hover:bg-gray-800 text-white font-light tracking-wide rounded-lg transition-all duration-300 text-sm sm:text-base shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
          Apply Filters
        </button>
        <button className="w-full px-6 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-light tracking-wide rounded-lg transition-all duration-300 text-sm sm:text-base">
          Clear All
        </button>
      </div>
    </div>
  )
}

