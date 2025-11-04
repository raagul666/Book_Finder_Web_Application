import { GENRES, SORT_OPTIONS, RATING_OPTIONS } from '../../utils/constants'
import TrueFocusAnimation from '../animationComponents/TrueFocusAnimation'


const FilterSidebar = ({ filters, onFilterChange }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-20 h-fit">
      <h3 className="font-bold text-lg text-gray-900 mb-6">Filters</h3>

      {/* Genre Filter with True Focus Animation */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-800 mb-3">Genre</h4>
        <TrueFocusAnimation
          sentence="Select Genre Category"
          onWordSelect={(word) => console.log('Selected:', word)}
        />
        <select
          value={filters.genre}
          onChange={(e) => onFilterChange('genre', e.target.value)}
          className="input-field mt-4"
        >
          <option value="">All Genres</option>
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      {/* Year Filter */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-800 mb-3">Publication Year</h4>
        <select
          value={filters.year}
          onChange={(e) => onFilterChange('year', e.target.value)}
          className="input-field"
        >
          <option value="">Any Year</option>
          <option value="2020-2024">2020-2024</option>
          <option value="2010-2019">2010-2019</option>
          <option value="2000-2009">2000-2009</option>
          <option value="before-2000">Before 2000</option>
        </select>
      </div>

      {/* Rating Filter */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-800 mb-3">Minimum Rating</h4>
        <select
          value={filters.rating}
          onChange={(e) => onFilterChange('rating', e.target.value)}
          className="input-field"
        >
          {RATING_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Sort Filter */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-800 mb-3">Sort By</h4>
        <select
          value={filters.sort}
          onChange={(e) => onFilterChange('sort', e.target.value)}
          className="input-field"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Reset Button */}
      <button
        onClick={() => {
          onFilterChange('reset', true)
        }}
        className="btn-secondary w-full"
      >
        Reset Filters
      </button>
    </div>
  )
}

export default FilterSidebar