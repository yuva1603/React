const StatsBar = () => {
  const stats = [
    { number: '50K+', label: 'Active Students', icon: '👨‍🎓' },
    { number: '500+', label: 'Expert Courses', icon: '📚' },
    { number: '95%', label: 'Completion Rate', icon: '🎯' },
    { number: '24/7', label: 'Lifetime Access', icon: '⏰' }
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {stats.map((stat, index) => (
        <div 
          key={stat.label}
          className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
        >
          <div className="text-3xl mb-3">{stat.icon}</div>
          <div className="text-2xl font-bold text-gray-900 mb-1">{stat.number}</div>
          <div className="text-gray-600 font-medium">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}

export default StatsBar