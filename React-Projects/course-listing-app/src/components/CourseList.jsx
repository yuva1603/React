import { useMemo } from 'react'
import CourseCard from './CourseCard'

const CourseList = ({ searchTerm, selectedCategory, sortBy, onCourseClick, onEnroll, enrolledCourses }) => {
  const courses = [
    {
      id: 1,
      title: 'React & Next.js Professional Masterclass',
      description: 'Build modern, scalable web applications with React 18, Next.js 14, and TypeScript. Learn advanced patterns and best practices.',
      instructor: 'Sarah Johnson',
      instructorAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
      duration: '28 hours',
      level: 'Intermediate',
      rating: 4.9,
      students: 28420,
      price: 129.99,
      originalPrice: 189.99,
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400',
      featured: true,
      tags: ['React', 'Next.js', 'TypeScript'],
      lastUpdated: '2024-01-15'
    },
    {
      id: 2,
      title: 'Machine Learning Engineering',
      description: 'Complete guide to building and deploying machine learning models in production environments.',
      instructor: 'Dr. Michael Chen',
      instructorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      duration: '42 hours',
      level: 'Advanced',
      rating: 4.8,
      students: 15680,
      price: 159.99,
      originalPrice: 229.99,
      category: 'Data Science',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400',
      featured: true,
      tags: ['Python', 'TensorFlow', 'MLOps'],
      lastUpdated: '2024-01-10'
    },
    {
      id: 3,
      title: 'UI/UX Design System Mastery',
      description: 'Create consistent, scalable design systems using Figma, Storybook, and modern design principles.',
      instructor: 'Alex Thompson',
      instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      duration: '24 hours',
      level: 'Intermediate',
      rating: 4.7,
      students: 19850,
      price: 99.99,
      category: 'Design',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400',
      featured: false,
      tags: ['Figma', 'Design Systems', 'UX'],
      lastUpdated: '2024-01-08'
    },
    {
      id: 4,
      title: 'iOS Development with SwiftUI',
      description: 'Build beautiful, native iOS apps using SwiftUI and modern Apple development practices.',
      instructor: 'Jessica Park',
      instructorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      duration: '36 hours',
      level: 'Intermediate',
      rating: 4.8,
      students: 12430,
      price: 139.99,
      category: 'Mobile Development',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400',
      featured: true,
      tags: ['SwiftUI', 'iOS', 'Mobile'],
      lastUpdated: '2024-01-12'
    },
    {
      id: 5,
      title: 'Digital Marketing Strategy 2024',
      description: 'Comprehensive digital marketing strategies including SEO, social media, and content marketing.',
      instructor: 'Maria Rodriguez',
      instructorAvatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150',
      duration: '18 hours',
      level: 'Beginner',
      rating: 4.6,
      students: 21560,
      price: 79.99,
      originalPrice: 119.99,
      category: 'Marketing',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
      featured: false,
      tags: ['Marketing', 'SEO', 'Social Media'],
      lastUpdated: '2024-01-05'
    },
    {
      id: 6,
      title: 'Business Analytics & Data Visualization',
      description: 'Transform raw data into actionable business insights using Tableau and Power BI.',
      instructor: 'Robert Kim',
      instructorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      duration: '22 hours',
      level: 'Beginner',
      rating: 4.7,
      students: 18790,
      price: 89.99,
      category: 'Business',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
      featured: false,
      tags: ['Analytics', 'Tableau', 'Business Intelligence'],
      lastUpdated: '2024-01-03'
    }
  ]

  const filteredAndSortedCourses = useMemo(() => {
    let filtered = courses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory
      
      return matchesSearch && matchesCategory
    })

    // Sorting logic
    switch (sortBy) {
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'newest':
        filtered.sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated))
        break
      default: // popular
        filtered.sort((a, b) => b.students - a.students)
    }

    return filtered
  }, [searchTerm, selectedCategory, sortBy])

  if (filteredAndSortedCourses.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">🔍</span>
        </div>
        <h3 className="text-2xl font-bold text-gray-700 mb-3">No courses found</h3>
        <p className="text-gray-500 max-w-md mx-auto">
          Try adjusting your search terms or browse different categories. We're constantly adding new courses!
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
      {filteredAndSortedCourses.map(course => (
        <CourseCard 
          key={course.id} 
          course={course} 
          onCourseClick={onCourseClick}
          onEnroll={onEnroll}
          isEnrolled={enrolledCourses.includes(course.id)}
        />
      ))}
    </div>
  )
}

export default CourseList