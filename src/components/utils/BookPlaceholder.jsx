const BookPlaceholder = ({ title = 'Book Title', author = 'Author', size = 'md' }) => {
  const sizes = {
    sm: { w: 'w-32', h: 'h-40', icon: 24 },
    md: { w: 'w-48', h: 'h-72', icon: 48 },
    lg: { w: 'w-64', h: 'h-96', icon: 64 },
  }

  const { w, h, icon } = sizes[size]

  // Generate gradient based on title hash
  const hash = title.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  const colors = [
    ['from-amber-400', 'to-orange-500'],
    ['from-purple-400', 'to-pink-500'],
    ['from-blue-400', 'to-cyan-500'],
    ['from-green-400', 'to-emerald-500'],
    ['from-red-400', 'to-rose-500'],
  ]
  const gradientPair = colors[hash % colors.length]

  return (
    <div
      className={`${w} ${h} bg-gradient-to-br ${gradientPair[0]} ${gradientPair[1]} rounded-lg flex flex-col items-center justify-center shadow-lg relative overflow-hidden group`}
      style={{
        backgroundImage: `linear-gradient(135deg, var(--color-1), var(--color-2))`,
        '--color-1': ['#fbbf24', '#a78bfa', '#60a5fa', '#4ade80', '#f87171'][hash % 5],
        '--color-2': ['#f97316', '#ec4899', '#06b6d4', '#10b981', '#fb7185'][hash % 5],
      }}
    >
      {/* Shimmer Effect */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-20"
        style={{
          background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.8) 50%, transparent 70%)',
          animation: 'shimmer 2s infinite',
        }}
      />

      {/* Book Icon */}
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 64 64"
        fill="none"
        stroke="white"
        strokeWidth="2"
        className="relative z-10 drop-shadow-lg"
      >
        {/* Book Cover */}
        <path d="M12 8H52V56H12Z" fill="none" stroke="white" strokeWidth="2" />
        {/* Book Spine */}
        <path d="M12 8V56" stroke="white" strokeWidth="2" />
        {/* Pages */}
        <line x1="20" y1="16" x2="45" y2="16" stroke="white" strokeWidth="1.5" />
        <line x1="20" y1="24" x2="45" y2="24" stroke="white" strokeWidth="1.5" />
        <line x1="20" y1="32" x2="45" y2="32" stroke="white" strokeWidth="1.5" />
        <line x1="20" y1="40" x2="40" y2="40" stroke="white" strokeWidth="1.5" />
        <line x1="20" y1="48" x2="35" y2="48" stroke="white" strokeWidth="1.5" />
      </svg>

      {/* Title and Author */}
      <div className="absolute bottom-4 left-4 right-4 z-20 text-center">
        <p className="text-white text-xs font-bold truncate">{title}</p>
        <p className="text-white/80 text-xs truncate">{author}</p>
      </div>
    </div>
  )
}

export default BookPlaceholder