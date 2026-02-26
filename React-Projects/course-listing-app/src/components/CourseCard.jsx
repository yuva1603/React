import { useState } from 'react'

const CourseCard = ({ course, onCourseClick, onEnroll, isEnrolled }) => {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const getLevelColor = (level) => {
    switch (level.toLowerCase()) {
      case 'beginner': return 'from-green-500 to-emerald-600'
      case 'intermediate': return 'from-yellow-500 to-orange-500'
      case 'advanced': return 'from-red-500 to-pink-600'
      default: return 'from-gray-500 to-gray-600'
    }
  }

  const getLevelTextColor = (level) => {
    switch (level.toLowerCase()) {
      case 'beginner': return 'text-green-700'
      case 'intermediate': return 'text-yellow-700'
      case 'advanced': return 'text-red-700'
      default: return 'text-gray-700'
    }
  }

  const handleEnrollClick = (e) => {
    e.stopPropagation()
    onEnroll(course.id)
  }

  return (
    <div 
      className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform ${
        isHovered ? 'scale-105 -translate-y-2' : 'scale-100'
      } ${course.featured ? 'ring-2 ring-blue-500 ring-opacity-50' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onCourseClick(course)}
    >
      {/* Course Image */}
      <div className="relative overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
            <span className="text-gray-400">📚</span>
          </div>
        )}
        <img 
          src={course.image} 
          alt={course.title}
          className={`w-full h-48 object-cover transition-transform duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Featured Badge */}
        {course.featured && (
          <div className="absolute top-4 left-4 bg-linear-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
            ⭐ Featured
          </div>
        )}

        {/* Level Badge */}
        <div className="absolute top-4 right-4">
          <span className={`bg-linear-to-r ${getLevelColor(course.level)} text-white px-3 py-1 rounded-full text-xs font-bold shadow-md`}>
            {course.level}
          </span>
        </div>

        {/* Instructor */}
        <div className="absolute bottom-4 left-4 flex items-center space-x-2">
          <img 
            src={course.instructorAvatar} 
            alt={course.instructor}
            className="w-8 h-8 rounded-full border-2 border-white shadow-md"
          />
          <span className="text-white text-sm font-semibold drop-shadow-md">{course.instructor}</span>
        </div>
      </div>

      {/* Course Content */}
      <div className="p-6">
        {/* Category and Rating */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
            {course.category}
          </span>
          <div className="flex items-center space-x-1 bg-yellow-50 px-2 py-1 rounded">
            <span className="text-yellow-500 text-lg">★</span>
            <span className="text-sm font-bold text-gray-800">{course.rating}</span>
            <span className="text-xs text-gray-500">({(course.students / 1000).toFixed(1)}k)</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 leading-tight">
          {course.title}
        </h3>
        
        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {course.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {course.tags.map(tag => (
            <span key={tag} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
              #{tag}
            </span>
          ))}
        </div>

        {/* Meta Info */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <span>⏱️</span>
              <span>{course.duration}</span>
            </span>
            <span className="flex items-center space-x-1">
              <span>🔄</span>
              <span>{new Date(course.lastUpdated).toLocaleDateString()}</span>
            </span>
          </div>
        </div>

        {/* Price and Enroll Button */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gray-900">
              ${course.price}
            </span>
            {course.originalPrice && (
              <span className="text-lg text-gray-500 line-through">
                ${course.originalPrice}
              </span>
            )}
          </div>
          
          <button 
            onClick={handleEnrollClick}
            disabled={isEnrolled}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg ${
              isEnrolled 
                ? 'bg-green-600 text-white cursor-default' 
                : 'bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white transform hover:scale-105'
            }`}
          >
            {isEnrolled ? 'Enrolled ✓' : 'Enroll Now'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default CourseCard