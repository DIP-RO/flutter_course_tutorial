'use client';

import { notFound } from 'next/navigation';
import Link from 'next/link';
import { lessons } from '@/lib/courseData';
import { useEffect, useState } from 'react';
import EvaluationForm from '@/components/EvaluationForm';
export default function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const [lessonId, setLessonId] = useState<number | null>(null);
  const [code, setCode] = useState<string>('Loading...');

  useEffect(() => {
    params.then(resolved => {
      setLessonId(parseInt(resolved.id));
    });
  }, [params]);

  useEffect(() => {
    if (lessonId !== null) {
      const lesson = lessons.find((l) => l.id === lessonId);
      if (lesson) {
        // Load code from the parent directory
        fetch(`/api/code/${lesson.fileName}`)
          .then(res => res.text())
          .then(text => setCode(text))
          .catch(() => setCode('// Code file not available'));
      }
    }
  }, [lessonId]);

  if (lessonId === null) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const lesson = lessons.find((l) => l.id === lessonId);

  if (!lesson) {
    notFound();
  }

  const currentIndex = lessons.findIndex((l) => l.id === lessonId);
  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    alert('Code copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-8">
        <div className="container mx-auto px-4">
          <Link href="/lessons" className="inline-block mb-4 text-blue-100 hover:text-white">
            ← Back to All Lessons
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-white bg-opacity-20 px-4 py-2 rounded-full text-sm font-semibold">
              Lesson {lesson.id}
            </span>
            <span
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                lesson.difficulty === 'Beginner'
                  ? 'bg-green-500'
                  : lesson.difficulty === 'Intermediate'
                  ? 'bg-yellow-500'
                  : 'bg-red-500'
              }`}
            >
              {lesson.difficulty}
            </span>
            <span className="bg-white bg-opacity-20 px-4 py-2 rounded-full text-sm font-semibold">
              {lesson.category}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{lesson.title}</h1>
          <p className="text-xl text-blue-100">{lesson.description}</p>
        </div>
      </header>

      {/* Topics Covered */}
      <section className="bg-white border-b py-6">
        <div className="container mx-auto px-4">
          <h2 className="text-lg font-bold text-gray-800 mb-3">Topics Covered:</h2>
          <div className="flex flex-wrap gap-2">
            {lesson.topics.map((topic, i) => (
              <span
                key={i}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Code Section */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Source Code</h2>
              <div className="flex gap-2">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm font-medium">
                  {lesson.fileName}
                </span>
                <button
                  onClick={handleCopyCode}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-1 rounded-lg text-sm font-medium transition"
                >
                  Copy Code
                </button>
              </div>
            </div>
            <div className="bg-gray-900 rounded-lg p-6 overflow-x-auto">
              <pre className="text-sm text-gray-100 font-mono">
                <code>{code}</code>
              </pre>
            </div>
          </div>

          {/* How to Run */}
          <div className="mt-6 bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
            <h3 className="text-lg font-bold text-gray-800 mb-2">💡 How to Run</h3>
            <p className="text-gray-700 mb-2">
              Make sure you have Dart SDK installed. Then run:
            </p>
            <div className="bg-gray-900 rounded-lg p-4 mt-2">
              <code className="text-green-400 font-mono">dart run {lesson.fileName}</code>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex justify-between items-center">
            <div>
              {prevLesson && (
                <Link
                  href={`/lessons/${prevLesson.id}`}
                  className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-lg shadow hover:shadow-md transition border border-gray-200"
                >
                  <span>←</span>
                  <div className="text-left">
                    <div className="text-xs text-gray-500">Previous</div>
                    <div className="font-semibold text-gray-800">{prevLesson.title}</div>
                  </div>
                </Link>
              )}
            </div>
            <div>
              {nextLesson && (
                <Link
                  href={`/lessons/${nextLesson.id}`}
                  className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:shadow-md transition"
                >
                  <div className="text-right">
                    <div className="text-xs text-blue-100">Next</div>
                    <div className="font-semibold">{nextLesson.title}</div>
                  </div>
                  <span>→</span>
                </Link>
              )}
            </div>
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

      {/* Evaluation Form */}
      <EvaluationForm lessonId={lesson.id} lessonTitle={lesson.title} />
    </div>
  );
}
