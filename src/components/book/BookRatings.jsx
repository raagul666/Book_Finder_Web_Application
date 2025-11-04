import { StarIcon } from '../../assets/icons/svgIcons'

/**
 * Book ratings component
 * Shows ratings and reviews
 */
const BookRatings = ({ rating, reviewCount }) => {
  return (
    <div className="card">
      <h3 className="font-bold text-lg text-gray-900 mb-4">Ratings & Reviews</h3>

      {/* Overall Rating */}
      <div className="flex items-center gap-4 mb-6">
        <div className="text-center">
          <p className="text-4xl font-bold text-amber-600">
            {rating ? rating.toFixed(1) : '0.0'}
          </p>
          <p className="text-sm text-gray-600">out of 5</p>
        </div>

        <div className="flex-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <StarIcon
                key={i}
                size={24}
                color={i < Math.round(rating || 0) ? '#f59e0b' : '#d1d5db'}
                filled={i < Math.round(rating || 0)}
              />
            ))}
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Based on {reviewCount || 0} reviews
          </p>
        </div>
      </div>

      {/* Rating Breakdown */}
      <div className="space-y-2">
        {[5, 4, 3, 2, 1].map((stars) => (
          <div key={stars} className="flex items-center gap-3">
            <span className="text-sm text-gray-600 w-12">{stars} stars</span>
            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-500 rounded-full"
                style={{ width: `${Math.random() * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BookRatings