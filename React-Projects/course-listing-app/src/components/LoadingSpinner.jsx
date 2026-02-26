const LoadingSpinner = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <h3 className="text-xl font-semibold text-gray-700">Loading Amazing Courses...</h3>
        <p className="text-gray-500 mt-2">Preparing your learning journey</p>
      </div>
    </div>
  )
}

export default LoadingSpinner