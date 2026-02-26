import { useState } from 'react'

const CourseModal = ({ course, isOpen, onClose, onEnroll, isEnrolled }) => {
  const [activeTab, setActiveTab] = useState('overview')

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-purple-800 bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="relative">
          <img 
            src={course.image} 
            alt={course.title}
            className="w-full h-64 object-cover"
          />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-8 max-h-[60vh] overflow-y-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content */}
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{course.title}</h2>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-2">
                  <img 
                    src={course.instructorAvatar} 
                    alt={course.instructor}
                    className="w-10 h-10 rounded-full"
                  />
                  <span className="font-semibold text-gray-700">{course.instructor}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-yellow-500">★</span>
                  <span className="font-semibold">{course.rating}</span>
                  <span className="text-gray-500">({(course.students / 1000).toFixed(1)}k students)</span>
                </div>
              </div>

              {/* Tabs */}
              <div className="border-b border-gray-200 mb-6">
                <div className="flex space-x-8">
                  {['overview', 'curriculum', 'reviews'].map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`pb-4 px-1 font-medium capitalize transition-colors ${
                        activeTab === tab 
                          ? 'text-blue-600 border-b-2 border-blue-600' 
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content */}
              <div className="prose max-w-none">
                {activeTab === 'overview' && (
                  <div>
                    <p className="text-gray-700 text-lg leading-relaxed mb-6">
                      {course.description}
                    </p>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="font-semibold text-gray-900">Duration</div>
                        <div className="text-gray-600">{course.duration}</div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="font-semibold text-gray-900">Level</div>
                        <div className="text-gray-600">{course.level}</div>
                      </div>
                    </div>
                  </div>
                )}
                {activeTab === 'curriculum' && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">Course Content</h4>
                    <div className="space-y-3">
                      {[1, 2, 3, 4, 5].map(module => (
                        <div key={module} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-700">Module {module}: Advanced Concepts</span>
                          <span className="text-gray-500">45 min</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:w-80">
              <div className="bg-gray-50 rounded-xl p-6 sticky top-4">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-gray-900 mb-2">${course.price}</div>
                  {course.originalPrice && (
                    <div className="text-lg text-gray-500 line-through">${course.originalPrice}</div>
                  )}
                </div>

                <button 
                  onClick={() => onEnroll(course.id)}
                  disabled={isEnrolled}
                  className={`w-full py-4 rounded-xl font-semibold text-lg mb-4 transition-all ${
                    isEnrolled
                      ? 'bg-green-600 text-white cursor-default'
                      : 'bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
                  }`}
                >
                  {isEnrolled ? 'Enrolled ✓' : 'Enroll Now'}
                </button>

                <div className="text-sm text-gray-600 text-center">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <span>✅</span>
                    <span>Lifetime access</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <span>✅</span>
                    <span>Certificate of completion</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <span>✅</span>
                    <span>30-day money-back guarantee</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseModal