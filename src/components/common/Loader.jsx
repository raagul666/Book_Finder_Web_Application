const Loader = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      {/* Animated Spinner */}
      <div className="relative w-16 h-16 mb-6">
        {/* Outer Ring */}
        <div className="absolute inset-0 border-4 border-gray-200 rounded-full" />
        {/* Spinning Ring */}
        <div className="absolute inset-0 border-4 border-transparent border-t-amber-500 border-r-orange-500 rounded-full animate-spin-smooth" />
        {/* Center Dot */}
        <div className="absolute inset-4 border-4 border-amber-100 rounded-full flex items-center justify-center">
          <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse-soft" />
        </div>
      </div>

      {/* Message */}
      <p className="text-gray-600 font-semibold">{message}</p>
      <p className="text-sm text-gray-500 mt-2">This might take a moment...</p>
    </div>
  )
}

export default Loader