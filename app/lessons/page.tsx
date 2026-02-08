'use client';

import { useState } from 'react';
import Link from 'next/link';
import { lessons, categories } from '@/lib/courseData';

export default function LessonsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLessons = lessons
    .filter(lesson => 
      (selectedCategory === 'All' || lesson.category === selectedCategory) &&
      (searchQuery === '' || 
        lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lesson.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lesson.topics.some(topic => topic.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    )
    .sort((a, b) => a.id - b.id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Link href="/" className="inline-block mb-4 text-blue-100 hover:text-white">
              ← Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              All Dart Lessons
            </h1>
            <p className="text-xl text-blue-100">
              {filteredLessons.length} lessons available
            </p>
          </div>
        </div>
      </header>

      {/* Filters */}
      <section className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="max-w-6xl mx-auto">
            {/* Search */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Search lessons, topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lessons Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {filteredLessons.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No lessons found matching your criteria</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredLessons.map((lesson) => (
                  <Link
                    key={lesson.id}
                    href={`/lessons/${lesson.id}`}
                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-6 border border-gray-100"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                        Lesson {lesson.id}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          lesson.difficulty === 'Beginner'
                            ? 'bg-green-100 text-green-700'
                            : lesson.difficulty === 'Intermediate'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {lesson.difficulty}
                      </span>
                    </div>

                    <span className="inline-block bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-medium mb-2">
                      {lesson.category}
                    </span>

                    <h3 className="text-xl font-bold mb-2 text-gray-800">
                      {lesson.title}
                    </h3>
                    <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                      {lesson.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {lesson.topics.slice(0, 3).map((topic, i) => (
                        <span
                          key={i}
                          className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                        >
                          {topic}
                        </span>
                      ))}
                      {lesson.topics.length > 3 && (
                        <span className="text-gray-500 text-xs py-1">
                          +{lesson.topics.length - 3} more
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2026 Dart Learning Course • {lessons.length} Interactive Lessons
          </p>
        </div>
      </footer>
    </div>
  );
}
