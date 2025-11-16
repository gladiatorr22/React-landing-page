import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <Link 
      to={`/products/${product.id}`}
      className="group block"
    >
      <div className="relative overflow-hidden bg-gray-100 aspect-square mb-6 rounded-lg border border-gray-200 shadow-md hover:shadow-xl transition-all duration-500 group-hover:scale-[1.02]">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="px-6 py-3 bg-white/95 backdrop-blur-sm text-gray-900 font-light tracking-wide rounded-full shadow-lg border border-gray-200">
            Quick Add
          </div>
        </div>
      </div>
      <div className="text-center sm:text-left">
        <h3 className="text-lg sm:text-xl font-normal tracking-tight text-gray-900 mb-2 group-hover:text-gray-700 transition-colors duration-300">
          {product.name}
        </h3>
        <p className="text-base sm:text-lg text-gray-700 font-light">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  )
}

