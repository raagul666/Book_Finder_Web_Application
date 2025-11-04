import { Link } from 'react-router-dom'

/**
 * Author card component
 * Displays author information
 */
const AuthorCard = ({ author }) => {
  const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${author.name}`

  return (
    <div className="card text-center hover:shadow-lg transition-all">
      {/* Avatar */}
      <img
        src={avatarUrl}
        alt={author.name}
        className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
      />

      {/* Name */}
      <h3 className="font-bold text-lg text-gray-900 mb-2">{author.name}</h3>

      {/* Work Count */}
      <p className="text-sm text-gray-600 mb-4">
        <span className="font-semibold text-amber-600">{author.workCount || 0}</span> Works
      </p>

      {/* Details Button */}
      <Link
        to={`/author/${author.key.split('/').pop()}`}
        className="inline-block btn-outline text-sm"
      >
        View Author
      </Link>
    </div>
  )
}

export default AuthorCard