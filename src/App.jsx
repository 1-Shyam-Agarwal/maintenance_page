import './App.css'

function App() {
  return (
    <div className="min-h-screen flex flex-col gap-4 justify-center items-center bg-gradient-to-br from-gray-200 to-gray-300 text-gray-800 px-4">
      {/* Upper box */}
      <div className="bg-white cursor-default rounded-sm p-8 md:p-10 text-center max-w-md w-full shadow-sm">
        <h1 className="text-xl font-normal mb-4 text-[#fca311]">
          🚧  Site Under Maintenance
        </h1>

        <p className="text-gray-600 mb-4">
          We’re currently making some improvements to serve you better.
        </p>

        <p className="text-sm text-gray-500 mt-6">
          We’ll be back soon. Thank you for your patience.
        </p>
      </div>

      {/* Lower box with contrast */}
      <div className="bg-[#14213d] rounded-sm p-6 md:p-8 text-center max-w-md w-full shadow-sm">
        <p className="text-gray-200 mb-4 text-sm sm:text-base">
          In the meantime, please send your documents to:
        </p>

        <div className="w-full flex justify-center">
          <p className="break-words text-sm overflow-auto text-center bg-blue-400 text-white font-normal px-4 py-2 rounded-sm hover:bg-blue-500 transition duration-300 max-w-[90%] sm:max-w-full">
            xeroxshop.nd@bharatividyapeeth.edu
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
