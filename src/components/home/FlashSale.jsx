import { useEffect, useState } from 'react'

const FlashSale = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 5,
    hours: 12,
    minutes: 30,
    seconds: 45,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev
        seconds--
        if (seconds < 0) {
          seconds = 59
          minutes--
          if (minutes < 0) {
            minutes = 59
            hours--
            if (hours < 0) {
              hours = 23
              days--
            }
          }
        }
        return { days, hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div>
      {/* Section Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Flash Sale</h2>
        <p className="text-gray-600 mt-2">Limited time offers</p>
      </div>

      {/* Sale Card */}
      <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border-2 border-orange-200">
        {/* Countdown Timer */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {[
            { label: 'D', value: timeLeft.days },
            { label: 'H', value: timeLeft.hours },
            { label: 'M', value: timeLeft.minutes },
            { label: 'S', value: timeLeft.seconds },
          ].map((item, idx) => (
            <div key={idx} className="bg-gray-900 text-white rounded-lg p-3 text-center">
              <div className="text-2xl font-bold">
                {String(item.value).padStart(2, '0')}
              </div>
              <div className="text-xs mt-1">{item.label}</div>
            </div>
          ))}
        </div>

        {/* Sale Item */}
        <div className="bg-white rounded-lg p-4 mb-4">
          <p className="text-sm text-gray-600 mb-1">Featured Deal</p>
          <p className="text-lg font-bold text-gray-900 mb-2">
            Special Book Bundle
          </p>
          <p className="text-sm text-gray-600 mb-3">
            Get 3 bestselling books at 50% off
          </p>
          <button className="w-full bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
            Shop Now
          </button>
        </div>

        {/* Second Sale Item */}
        <div className="bg-white rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-1">Daily Deal</p>
          <p className="text-lg font-bold text-gray-900 mb-2">
            The World's Best Inspiring Stories
          </p>
          <p className="text-sm text-gray-600 mb-3">
            Just ₹230 - Save ₹100
          </p>
          <button className="w-full bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
            View Deal
          </button>
        </div>
      </div>
    </div>
  )
}

export default FlashSale