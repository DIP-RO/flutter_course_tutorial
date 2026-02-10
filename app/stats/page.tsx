'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Stats {
  totalEvaluations: number;
  averageRating: string;
  totalUsers: number;
}

interface Evaluation {
  id: number;
  name: string;
  lesson_id: number;
  lesson_title: string;
  rating: number;
  understanding: string;
  difficulty: string;
  comments: string;
  created_at: string;
}

export default function StatsPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [evaluations, setEvaluations] = useState<Evaluation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/evaluations/stats')
      .then(res => res.json())
      .then(data => {
        setStats(data.statistics);
        setEvaluations(data.evaluations);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching stats:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="text-center">
          <div className="text-4xl mb-4">📊</div>
          <p className="text-gray-600">Loading statistics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="container mx-auto px-4">
          <Link href="/" className="inline-block mb-4 text-blue-100 hover:text-white">
            ← Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Course Statistics
          </h1>
          <p className="text-xl text-blue-100">
            Student feedback and evaluation data
          </p>
        </div>
      </header>

      {/* Statistics Cards */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="text-4xl mb-2">📝</div>
              <div className="text-3xl font-bold text-gray-800">{stats?.totalEvaluations || 0}</div>
              <div className="text-gray-600">Total Evaluations</div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="text-4xl mb-2">⭐</div>
              <div className="text-3xl font-bold text-gray-800">{stats?.averageRating || 0}</div>
              <div className="text-gray-600">Average Rating</div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="text-4xl mb-2">👥</div>
              <div className="text-3xl font-bold text-gray-800">{stats?.totalUsers || 0}</div>
              <div className="text-gray-600">Unique Students</div>
            </div>
          </div>

          {/* Recent Evaluations */}
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Recent Evaluations</h2>
            
            {evaluations.length === 0 ? (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <div className="text-6xl mb-4">📭</div>
                <p className="text-gray-600 text-lg">No evaluations yet. Be the first to submit one!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {evaluations.map((evaluation) => (
                  <div key={evaluation.id} className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-800">{evaluation.name}</h3>
                        <p className="text-sm text-gray-600">
                          Lesson {evaluation.lesson_id}: {evaluation.lesson_title}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">
                          {'⭐'.repeat(evaluation.rating)}
                        </span>
                        <span className="text-gray-600 font-semibold">
                          {evaluation.rating}/5
                        </span>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <span className="text-sm font-semibold text-gray-700">Understanding: </span>
                        <span className={`px-2 py-1 rounded text-sm ${
                          evaluation.understanding === 'excellent' ? 'bg-green-100 text-green-700' :
                          evaluation.understanding === 'good' ? 'bg-blue-100 text-blue-700' :
                          evaluation.understanding === 'fair' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {evaluation.understanding.charAt(0).toUpperCase() + evaluation.understanding.slice(1)}
                        </span>
                      </div>

                      <div>
                        <span className="text-sm font-semibold text-gray-700">Difficulty: </span>
                        <span className={`px-2 py-1 rounded text-sm ${
                          evaluation.difficulty === 'very-easy' || evaluation.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                          evaluation.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {evaluation.difficulty.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                        </span>
                      </div>
                    </div>

                    {evaluation.comments && (
                      <div className="bg-gray-50 rounded-lg p-4 mt-4">
                        <p className="text-sm font-semibold text-gray-700 mb-2">Comments:</p>
                        <p className="text-gray-600">{evaluation.comments}</p>
                      </div>
                    )}

                    <div className="text-xs text-gray-400 mt-4">
                      {new Date(evaluation.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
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
            © 2026 Dart Learning Course • Statistics Dashboard
          </p>
        </div>
      </footer>
    </div>
  );
}
