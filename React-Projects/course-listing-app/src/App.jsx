import { useState, useEffect } from 'react'
import CourseList from './components/CourseList'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import Header from './components/Header'
import StatsBar from './components/StatsBar'
import CourseModal from './components/CourseModal'
import LoadingSpinner from './components/LoadingSpinner'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('popular')
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [enrolledCourses, setEnrolledCourses] = useState([])

  const categories = ['All', 'Web Development', 'Data Science', 'Design', 'Business', 'Marketing', 'Mobile Development']

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  const handleEnroll = (courseId) => {
    setEnrolledCourses(prev => [...prev, courseId])
    // In real app, you would make an API call here
  }

  const handleCourseClick = (course) => {
    setSelectedCourse(course)
    setIsModalOpen(true)
  }

  if (isLoading) {
    return <LoadingSpinner />
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span>🎓</span>
            <span>Learn from industry experts</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6 bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text">
            Master New Skills Today
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover your perfect learning path with our comprehensive collection of 
            <span className="font-semibold text-blue-600"> 500+ professional courses</span> taught by industry leaders
          </p>
        </div>

        <StatsBar />

        <div className="mb-8 space-y-6">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
            <CategoryFilter 
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
            
            <div className="flex items-center gap-4">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white shadow-sm"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <CourseList 
          searchTerm={searchTerm}
          selectedCategory={selectedCategory}
          sortBy={sortBy}
          onCourseClick={handleCourseClick}
          onEnroll={handleEnroll}
          enrolledCourses={enrolledCourses}
        />

        {isModalOpen && selectedCourse && (
          <CourseModal 
            course={selectedCourse}
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onEnroll={handleEnroll}
            isEnrolled={enrolledCourses.includes(selectedCourse.id)}
          />
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center space-x-6 mb-6">
            {['Web Development', 'Data Science', 'Design', 'Business'].map((category) => (
              <span key={category} className="text-gray-400 hover:text-white cursor-pointer transition-colors">
                {category}
              </span>
            ))}
          </div>
          <p className="text-gray-400">
            © 2024 LearnHub. Transforming careers through quality education.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App