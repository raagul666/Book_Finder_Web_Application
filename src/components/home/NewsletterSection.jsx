import { useState } from 'react'
import MagicBento from '../animationComponents/MagicBento'
import GradientTextAnimation from '../animationComponents/GradientTextAnimation'

const NewsletterSection = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 5000)
    }
  }

  const bentoCards = [
    {
      title: '📚 New Releases',
      description: 'Get first access to latest books and trending releases',
    },
    {
      title: '🎁 Exclusive Deals',
      description: 'Subscriber-only discounts and special offers',
    },
    {
      title: '⭐ Best Picks',
      description: 'Curated selections from expert reviewers',
    },
    {
      title: '💌 Weekly Digest',
      description: 'Handpicked recommendations every Sunday',
    },
  ]

  return (
    <section className="section-padding bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          {/* Heading */}
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold text-white">
              Stay Updated with
              <GradientTextAnimation text=" New Releases" />
            </h2>
            <p className="text-xl text-white/90">
              Subscribe to our newsletter and get notifications about new books, bestsellers, and exclusive offers.
            </p>
          </div>

          {/* Newsletter Form */}
          <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto w-full">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="input-field flex-1"
              />
              <button
                type="submit"
                className="btn-primary btn-base px-8 whitespace-nowrap"
              >
                Subscribe
              </button>
            </div>
            {subscribed && (
              <p className="text-white font-semibold animate-pulse">
                ✓ Thank you for subscribing! Check your email for confirmation.
              </p>
            )}
          </form>

          {/* Bento Benefits Grid */}
          <MagicBento cards={bentoCards} />

          {/* Privacy Notice */}
          <p className="text-sm text-white/80">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  )
}

export default NewsletterSection