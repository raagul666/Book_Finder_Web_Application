import { AlertCircle } from 'lucide-react'

/**
 * Error message component
 * Displays error states and messages
 */
const Error = ({ message = 'Something went wrong', retry = null }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 bg-red-50 rounded-lg border border-red-200 m-4">
      <div className="text-red-500 mb-3">
        <svg
          className="w-16 h-16"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <p className="text-red-700 font-medium text-center mb-4">{message}</p>
      {retry && (
        <button
          onClick={retry}
          className="btn-primary"
        >
          Try Again
        </button>
      )}
    </div>
  )
}

export default Error