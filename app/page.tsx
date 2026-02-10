import Link from 'next/link';
import { lessons, stats } from '@/lib/courseData';

export default function Home() {
  const featuredLessons = lessons.filter(l => [1, 2, 10, 21, 22, 25].includes(l.id));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Master Dart Programming
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Complete hands-on course with {stats.totalLessons} lessons covering basics to advanced concepts
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/lessons"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition shadow-lg"
              >
                Start Learning
              </Link>
              <a 
                href="#features"
                className="border-2 border-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition"
              >
                Explore Course
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl mb-2">📚</div>
              <div className="text-3xl font-bold text-gray-800">{stats.totalLessons}</div>
              <div className="text-gray-600">Lessons</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">💻</div>
              <div className="text-3xl font-bold text-gray-800">{stats.totalTopics}</div>
              <div className="text-gray-600">Topics</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">🏆</div>
              <div className="text-3xl font-bold text-gray-800">{stats.categories}</div>
              <div className="text-gray-600">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">📈</div>
              <div className="text-3xl font-bold text-gray-800">100%</div>
              <div className="text-gray-600">Practical</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            What You&apos;ll Learn
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Fundamentals</h3>
              <p className="text-gray-600 mb-4">
                Master variables, data types, operators, control flow, loops, and functions
              </p>
              <div className="text-sm text-blue-600 font-semibold">
                {stats.difficulty.beginner} Beginner Lessons
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-4xl mb-4">🏗️</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">OOP Concepts</h3>
              <p className="text-gray-600 mb-4">
                Learn classes, inheritance, abstract classes, interfaces, and mixins
              </p>
              <div className="text-sm text-purple-600 font-semibold">
                {stats.difficulty.intermediate} Intermediate Lessons
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Advanced Topics</h3>
              <p className="text-gray-600 mb-4">
                Async programming, streams, generics, null safety, and file I/O
              </p>
              <div className="text-sm text-green-600 font-semibold">
                {stats.difficulty.advanced} Advanced Lessons
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Lessons */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
            Featured Lessons
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Start your journey with these popular lessons
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {featuredLessons.map((lesson) => (
              <Link 
                key={lesson.id}
                href={`/lessons/${lesson.id}`}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-6 border border-gray-100"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                    Lesson {lesson.id}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    lesson.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                    lesson.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {lesson.difficulty}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{lesson.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{lesson.description}</p>
                <div className="flex flex-wrap gap-2">
                  {lesson.topics.slice(0, 3).map((topic, i) => (
                    <span key={i} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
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
          <div className="text-center mt-10">
            <Link 
              href="/lessons"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              View All Lessons →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Learn Dart Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-6 text-gray-800">
              Why Learn Dart?
            </h2>
            <p className="text-center text-gray-600 mb-12 text-lg">
              Dart is a modern, powerful language perfect for building high-performance applications
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-3 text-gray-800">🚀 Fast & Productive</h3>
                <p className="text-gray-700 leading-relaxed">
                  Dart compiles to native code for mobile, desktop, and web. With hot reload, you can see changes instantly. 
                  It&apos;s optimized for UI, making it perfect for Flutter development.
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-3 text-gray-800">🎯 Easy to Learn</h3>
                <p className="text-gray-700 leading-relaxed">
                  If you know JavaScript, Java, or C#, you&apos;ll feel at home. Dart&apos;s syntax is clean and familiar, 
                  making it easy for beginners while powerful enough for experts.
                </p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-3 text-gray-800">💪 Type Safe</h3>
                <p className="text-gray-700 leading-relaxed">
                  With sound null safety, Dart catches errors at compile time, not runtime. This means fewer bugs 
                  and more reliable code in production.
                </p>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-3 text-gray-800">🌍 Cross-Platform</h3>
                <p className="text-gray-700 leading-relaxed">
                  Write once, run everywhere. Dart powers Flutter apps on iOS, Android, Web, Windows, macOS, and Linux. 
                  One codebase, all platforms.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Path Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-6 text-gray-800">
              Your Learning Journey
            </h2>
            <p className="text-center text-gray-600 mb-12 text-lg">
              Follow this structured path to master Dart programming from scratch
            </p>

            <div className="space-y-6">
              {/* Step 1 */}
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">Foundation (Lessons 1-9)</h3>
                    <p className="text-gray-600 mb-3">
                      Start with the basics: variables, data types, operators, control flow, loops, and functions. 
                      Learn how to work with Lists, Sets, and Maps to store and manipulate data.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">Variables</span>
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">Control Flow</span>
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">Collections</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500">
                <div className="flex items-start gap-4">
                  <div className="bg-purple-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">Object-Oriented (Lessons 10-13)</h3>
                    <p className="text-gray-600 mb-3">
                      Master OOP concepts: create classes and objects, use inheritance to reuse code, 
                      implement interfaces for contracts, and leverage mixins for code sharing.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">Classes</span>
                      <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">Inheritance</span>
                      <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">Mixins</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
                <div className="flex items-start gap-4">
                  <div className="bg-green-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">Advanced (Lessons 14-20)</h3>
                    <p className="text-gray-600 mb-3">
                      Dive deep into advanced topics: handle errors gracefully, write null-safe code, 
                      create generic types, master async programming, work with streams, and perform file I/O.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">Async/Await</span>
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">Null Safety</span>
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">Generics</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-orange-500">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                    4
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">Practice (Lessons 21-26)</h3>
                    <p className="text-gray-600 mb-3">
                      Apply your knowledge with real problems: implement Fibonacci sequences, check palindromes, 
                      reverse strings, find prime numbers, calculate factorials, and solve array challenges.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">Algorithms</span>
                      <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">Problem Solving</span>
                      <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">Practice</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center">
              <h3 className="text-2xl font-bold mb-3">🎯 Pro Tip</h3>
              <p className="text-lg text-blue-100 max-w-2xl mx-auto">
                Don&apos;t rush! Take time to understand each concept. Run the code examples, 
                experiment with modifications, and practice writing your own programs. 
                Consistency is key to mastering programming.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dart Basics Theory */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-6 text-gray-800">
              Understanding Dart Fundamentals
            </h2>
            <p className="text-center text-gray-600 mb-12 text-lg">
              Core concepts every Dart developer should know
            </p>

            <div className="prose prose-lg max-w-none">
              {/* Variables Theory */}
              <div className="bg-blue-50 rounded-xl p-8 mb-8">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">📦 Variables & Data Types</h3>
                <p className="text-gray-700 mb-4">
                  In Dart, variables are containers that store data. Every variable has a type that determines what kind of data it can hold.
                </p>
                <div className="bg-white rounded-lg p-4 mb-4">
                  <pre className="text-sm text-gray-800">
                    <code>{`int age = 25;              // Whole numbers
double price = 99.99;       // Decimal numbers
String name = 'John';       // Text
bool isActive = true;       // true or false
var city = 'New York';      // Type inferred
dynamic anything = 'flexible'; // Any type`}</code>
                  </pre>
                </div>
                <p className="text-gray-700">
                  <strong>const</strong> creates compile-time constants (value must be known at compile time).
                  <strong> final</strong> creates runtime constants (value assigned once, can be computed at runtime).
                </p>
              </div>

              {/* Functions Theory */}
              <div className="bg-purple-50 rounded-xl p-8 mb-8">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">⚙️ Functions</h3>
                <p className="text-gray-700 mb-4">
                  Functions are reusable blocks of code that perform specific tasks. They help organize code and avoid repetition.
                </p>
                <div className="bg-white rounded-lg p-4 mb-4">
                  <pre className="text-sm text-gray-800">
                    <code>{`// Basic function
int add(int a, int b) {
  return a + b;
}

// Arrow function (shorthand)
int multiply(int a, int b) => a * b;

// Optional parameters
void greet([String name = 'Guest']) {
  print('Hello, $name');
}

// Named parameters
void printInfo({required String name, int age = 0}) {
  print('$name is $age years old');
}`}</code>
                  </pre>
                </div>
              </div>

              {/* OOP Theory */}
              <div className="bg-green-50 rounded-xl p-8 mb-8">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">🏗️ Object-Oriented Programming</h3>
                <p className="text-gray-700 mb-4">
                  OOP organizes code into objects that contain both data (properties) and behavior (methods). 
                  This makes code more modular, reusable, and easier to maintain.
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                  <li><strong>Classes:</strong> Blueprints for creating objects</li>
                  <li><strong>Objects:</strong> Instances of classes with actual data</li>
                  <li><strong>Inheritance:</strong> Child classes inherit from parent classes</li>
                  <li><strong>Encapsulation:</strong> Hide internal details, expose only what&apos;s needed</li>
                  <li><strong>Polymorphism:</strong> Same interface, different implementations</li>
                </ul>
              </div>

              {/* Async Theory */}
              <div className="bg-orange-50 rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">⏳ Asynchronous Programming</h3>
                <p className="text-gray-700 mb-4">
                  Async programming lets your code do other work while waiting for slow operations (like network requests or file I/O) to complete.
                </p>
                <div className="bg-white rounded-lg p-4 mb-4">
                  <pre className="text-sm text-gray-800">
                    <code>{`// Future represents a value that will be available later
Future<String> fetchData() async {
  // await pauses until operation completes
  var data = await networkRequest();
  return data;
}

// Use then() or async/await
fetchData().then((data) => print(data));

// Or with async/await
void main() async {
  var result = await fetchData();
  print(result);
}`}</code>
                  </pre>
                </div>
                <p className="text-gray-700">
                  <strong>async</strong> marks a function as asynchronous.
                  <strong> await</strong> pauses execution until the Future completes.
                  <strong> Future</strong> represents an async operation&apos;s result.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Join thousands of developers learning Dart programming with hands-on examples and detailed explanations
          </p>
          <Link 
            href="/lessons"
            className="inline-block bg-white text-blue-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition shadow-lg"
          >
            Start Your Journey
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex justify-center gap-8 mb-4">
            <Link href="/stats" className="text-gray-400 hover:text-white transition">
              📊 Statistics
            </Link>
            <Link href="/lessons" className="text-gray-400 hover:text-white transition">
              📚 All Lessons
            </Link>
          </div>
          <div className="text-center">
            <p className="text-gray-400">
              © 2026 Dart Learning Course • {stats.totalLessons} Interactive Lessons
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
