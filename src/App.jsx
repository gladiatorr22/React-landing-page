import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8 text-center">
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8">
        <a 
          href="https://vite.dev" 
          target="_blank"
          className="block transition-all duration-300 hover:drop-shadow-[0_0_2em_#646cffaa]"
        >
          <img 
            src={viteLogo} 
            className="h-12 w-12 sm:h-16 sm:w-16 md:h-20 md:w-20 lg:h-24 lg:w-24 p-2 sm:p-3 md:p-4 lg:p-6" 
            alt="Vite logo" 
          />
        </a>
        <a 
          href="https://react.dev" 
          target="_blank"
          className="block transition-all duration-300 hover:drop-shadow-[0_0_2em_#61dafbaa] motion-reduce:animate-none motion-safe:animate-[spin_20s_linear_infinite]"
        >
          <img 
            src={reactLogo} 
            className="h-12 w-12 sm:h-16 sm:w-16 md:h-20 md:w-20 lg:h-24 lg:w-24 p-2 sm:p-3 md:p-4 lg:p-6" 
            alt="React logo" 
          />
        </a>
      </div>
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-6 sm:mt-8 md:mt-10">
        Vite + React
      </h1>
      <div className="p-4 sm:p-6 md:p-8 mt-4 sm:mt-6 md:mt-8">
        <button 
          onClick={() => setCount((count) => count + 1)}
          className="px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          count is {count}
        </button>
        <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg">
          Edit <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm sm:text-base">src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base mt-4 sm:mt-6">
        Click on the Vite and React logos to learn more
      </p>
    </div>
  )
}

export default App
