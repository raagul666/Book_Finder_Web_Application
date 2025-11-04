import { Link } from 'react-router-dom'
import { BookIcon, ArrowRightIcon } from '../assets/icons/svgIcons'

/**
 * 404 Not Found page
 */
const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center p-4">
      <div className="text-center">
        <div className="mb-8">
          <BookIcon size={64} className="mx-auto text-amber-600" />
        </div>

        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <p className="text-2xl font-semibold text-gray-700 mb-2">Page Not Found</p>
        <p className="text-lg text-gray-600 mb-8">
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 btn-primary"
        >
          Go Back Home
          <ArrowRightIcon size={20} />
        </Link>
      </div>
    </div>
  )
}

export default NotFound