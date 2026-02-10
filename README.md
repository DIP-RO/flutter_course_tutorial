# 🎓 Dart Learning Course Website

A beautiful, modern Next.js website for learning Dart programming with **27 interactive lessons**.

![Dart Learning Course](https://img.shields.io/badge/Lessons-27-blue)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the website!

## ✨ Features

- ✅ **27 Comprehensive Lessons** - From basics to advanced topics
- 🎨 **Modern UI** - Beautiful gradient designs with Tailwind CSS
- 🔍 **Search & Filter** - Find lessons by category, difficulty, or keywords
- 💻 **Full Code Viewer** - View complete Dart source code with syntax
- 📱 **Fully Responsive** - Perfect on mobile, tablet, and desktop
- 📚 **Theory Sections** - Detailed explanations and learning paths
- ⚡ **Fast Performance** - Built with Next.js 16 and React 19

## 📖 Course Content

### 🎯 Basics (Lessons 0-9)
- Quick Reference Guide
- Hello World & Program Structure
- Variables & Data Types
- Operators & Expressions
- Control Flow (if, switch)
- Functions & Parameters
- Strings & Manipulation
- Lists (Arrays)
- Sets (Unique Collections)
- Maps (Key-Value Pairs)

### 🏗️ Object-Oriented Programming (Lessons 10-13)
- Classes & Objects
- Inheritance & Super
- Interfaces & Mixins
- Enums & Constants

### 🚀 Advanced Topics (Lessons 14-20)
- Exception Handling
- Generics & Type Parameters
- Async Programming (Future & async/await)
- File Operations & I/O
- Null Safety
- Typedef & Callable Classes
- Extension Methods

### 💡 Problem Solving (Lessons 21-26)
- Fibonacci Series
- Palindrome Checking
- String Reversal Techniques
- Prime Number Algorithms
- Factorial Calculations
- Array Manipulation Problems

## 📂 Project Structure

```
dart-course-website/
├── app/
│   ├── page.tsx                    # Home page with theory
│   ├── lessons/
│   │   ├── page.tsx                # All lessons page
│   │   └── [id]/
│   │       └── page.tsx            # Individual lesson viewer
│   ├── api/
│   │   └── code/
│   │       └── [filename]/
│   │           └── route.ts        # API to serve Dart files
│   ├── layout.tsx                  # Root layout
│   └── globals.css                 # Global styles
├── lib/
│   └── courseData.ts               # Lesson metadata
├── public/
│   ├── *.dart                      # All 27 Dart lesson files
│   └── ...                         # Static assets
├── sync-dart-files.sh              # Script to update Dart files
└── README.md
```

## 🎨 Pages Overview

### 🏠 Home Page (`/`)
- Hero section with course overview
- Statistics (27 lessons, 70+ topics, 7 categories)
- "Why Learn Dart?" section
- Structured learning journey (4 steps)
- Dart fundamentals theory
- Featured lessons showcase

### 📚 All Lessons (`/lessons`)
- Search functionality
- Category filters
- Difficulty badges
- Grid layout with lesson cards

### �� Individual Lesson (`/lessons/[id]`)
- Lesson details and description
- Topics covered
- **Full Dart source code viewer**
- Copy code functionality
- Previous/Next navigation
- Instructions to run locally

## 🔧 Technologies

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4
- **Deployment:** Vercel (recommended)

## 📝 Updating Lesson Files

If you modify any Dart files in the parent directory, sync them to the website:

```bash
# Run the sync script
./sync-dart-files.sh

# Or manually copy files
cp ../*.dart public/
git add public/*.dart
git commit -m "Update lesson files"
git push
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy with default settings

```bash
# Or use Vercel CLI
npm install -g vercel
vercel deploy
```

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Learning Path

1. **Start with Basics** (Lessons 0-9)
   - Learn core Dart syntax and fundamentals
   - Understand variables, functions, and collections

2. **Master OOP** (Lessons 10-13)
   - Understand classes and objects
   - Learn inheritance, interfaces, and mixins

3. **Explore Advanced** (Lessons 14-20)
   - Async programming and futures
   - Generics and null safety
   - File operations and extensions

4. **Practice Problems** (Lessons 21-26)
   - Apply knowledge to real algorithms
   - Solve common programming challenges

## 💡 Features Highlights

### Rich Theory Content
- Detailed explanations of Dart concepts
- Code examples for each topic
- Best practices and tips
- Visual learning paths

### Interactive Learning
- Search lessons by keywords
- Filter by category or difficulty
- Copy code with one click
- Navigate between lessons easily

### Modern Design
- Beautiful gradient colors
- Smooth transitions and animations
- Card-based layout
- Responsive on all devices

## 📄 License

Educational project for learning purposes.

## 🤝 Contributing

This is a learning project. Feel free to fork and customize for your own use!

## �� Support

For questions about Dart:
- [Dart Official Documentation](https://dart.dev/guides)
- [Dart API Reference](https://api.dart.dev)

---

**Made with ❤️ for Dart learners**

🎓 **Happy Learning!**
