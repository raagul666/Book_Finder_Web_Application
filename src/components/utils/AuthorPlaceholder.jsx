const AuthorPlaceholder = ({ name = 'Author', size = 'md' }) => {
  const sizes = {
    sm: 'w-10 h-10 text-xs',
    md: 'w-16 h-16 text-sm',
    lg: 'w-24 h-24 text-xl',
  }

  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()

  // Generate consistent color based on name
  const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  const colors = [
    ['from-amber-400', 'to-orange-500'],
    ['from-purple-400', 'to-pink-500'],
    ['from-blue-400', 'to-cyan-500'],
    ['from-green-400', 'to-emerald-500'],
    ['from-red-400', 'to-rose-500'],
    ['from-teal-400', 'to-blue-500'],
  ]
  const [fromColor, toColor] = colors[hash % colors.length]

  return (
    <div
      className={`${sizes[size]} rounded-full bg-gradient-to-br ${fromColor} ${toColor} flex items-center justify-center text-white font-bold shadow-md`}
    >
      {initials}
    </div>
  )
}

export default AuthorPlaceholder