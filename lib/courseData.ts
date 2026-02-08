// Course data structure for all Dart lessons
export interface Lesson {
  id: number;
  title: string;
  description: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  topics: string[];
  fileName: string;
}

export const lessons: Lesson[] = [
  {
    id: 1,
    title: "Hello World",
    description: "Your first Dart program! Learn the basic structure and how to print output.",
    category: "Basics",
    difficulty: "Beginner",
    topics: ["main function", "print statement", "program structure"],
    fileName: "01_hello_world.dart"
  },
  {
    id: 2,
    title: "Variables & Data Types",
    description: "Master all Dart data types: int, double, String, bool, var, dynamic, const, final, and null safety.",
    category: "Basics",
    difficulty: "Beginner",
    topics: ["variables", "int", "double", "String", "bool", "const", "final", "null safety"],
    fileName: "02_variables_datatypes.dart"
  },
  {
    id: 3,
    title: "Operators",
    description: "Learn all Dart operators: arithmetic, comparison, logical, assignment, and more.",
    category: "Basics",
    difficulty: "Beginner",
    topics: ["arithmetic", "comparison", "logical", "assignment", "null-aware operators"],
    fileName: "03_operators.dart"
  },
  {
    id: 4,
    title: "Control Flow",
    description: "Master if-else, switch statements, and control program flow.",
    category: "Basics",
    difficulty: "Beginner",
    topics: ["if-else", "switch", "ternary operator", "conditional logic"],
    fileName: "04_control_flow.dart"
  },
  {
    id: 5,
    title: "Loops",
    description: "Understand for, while, do-while loops and iteration techniques.",
    category: "Basics",
    difficulty: "Beginner",
    topics: ["for loop", "while loop", "do-while", "break", "continue"],
    fileName: "05_loops.dart"
  },
  {
    id: 6,
    title: "Functions",
    description: "Create reusable code with functions, parameters, and return values.",
    category: "Functions",
    difficulty: "Beginner",
    topics: ["function declaration", "parameters", "return types", "arrow functions"],
    fileName: "06_functions.dart"
  },
  {
    id: 7,
    title: "Collections - Lists",
    description: "Work with Lists (arrays) to store and manipulate multiple values.",
    category: "Collections",
    difficulty: "Beginner",
    topics: ["List", "arrays", "add", "remove", "iteration", "methods"],
    fileName: "07_lists.dart"
  },
  {
    id: 8,
    title: "Collections - Sets",
    description: "Use Sets for unique collections of items.",
    category: "Collections",
    difficulty: "Beginner",
    topics: ["Set", "unique values", "union", "intersection", "difference"],
    fileName: "08_sets.dart"
  },
  {
    id: 9,
    title: "Collections - Maps",
    description: "Store key-value pairs with Maps (dictionaries).",
    category: "Collections",
    difficulty: "Beginner",
    topics: ["Map", "key-value pairs", "dictionary", "access", "iteration"],
    fileName: "09_maps.dart"
  },
  {
    id: 10,
    title: "Classes & Objects",
    description: "Learn Object-Oriented Programming with classes, objects, and constructors.",
    category: "OOP",
    difficulty: "Intermediate",
    topics: ["class", "object", "constructor", "properties", "methods"],
    fileName: "10_classes_objects.dart"
  },
  {
    id: 11,
    title: "Inheritance",
    description: "Extend classes and reuse code with inheritance.",
    category: "OOP",
    difficulty: "Intermediate",
    topics: ["inheritance", "extends", "super", "override", "parent class"],
    fileName: "11_inheritance.dart"
  },
  {
    id: 12,
    title: "Abstract Classes & Interfaces",
    description: "Define contracts with abstract classes and implement interfaces.",
    category: "OOP",
    difficulty: "Intermediate",
    topics: ["abstract class", "interface", "implements", "contract"],
    fileName: "12_abstract_interface.dart"
  },
  {
    id: 13,
    title: "Mixins",
    description: "Reuse code across multiple classes with mixins.",
    category: "OOP",
    difficulty: "Intermediate",
    topics: ["mixin", "with keyword", "code reuse", "multiple inheritance"],
    fileName: "13_mixins.dart"
  },
  {
    id: 14,
    title: "Exception Handling",
    description: "Handle errors gracefully with try-catch-finally.",
    category: "Advanced",
    difficulty: "Intermediate",
    topics: ["try", "catch", "finally", "throw", "error handling"],
    fileName: "14_exception_handling.dart"
  },
  {
    id: 15,
    title: "Null Safety",
    description: "Write safer code with Dart's sound null safety.",
    category: "Advanced",
    difficulty: "Intermediate",
    topics: ["null safety", "nullable types", "non-nullable", "?", "!", "??"],
    fileName: "15_null_safety.dart"
  },
  {
    id: 16,
    title: "Generics",
    description: "Create flexible, reusable code with generic types.",
    category: "Advanced",
    difficulty: "Advanced",
    topics: ["generics", "type parameters", "T", "generic classes", "generic functions"],
    fileName: "16_generics.dart"
  },
  {
    id: 17,
    title: "Async Programming",
    description: "Handle asynchronous operations with Future and async/await.",
    category: "Advanced",
    difficulty: "Advanced",
    topics: ["Future", "async", "await", "asynchronous", "promises"],
    fileName: "17_async_await.dart"
  },
  {
    id: 18,
    title: "Streams",
    description: "Work with continuous data flows using Streams.",
    category: "Advanced",
    difficulty: "Advanced",
    topics: ["Stream", "StreamController", "listen", "async*", "yield"],
    fileName: "18_streams.dart"
  },
  {
    id: 19,
    title: "File I/O",
    description: "Read and write files in Dart.",
    category: "Advanced",
    difficulty: "Advanced",
    topics: ["File", "read", "write", "I/O", "async file operations"],
    fileName: "19_file_io.dart"
  },
  {
    id: 20,
    title: "Extension Methods",
    description: "Add new functionality to existing classes.",
    category: "Advanced",
    difficulty: "Advanced",
    topics: ["extension", "extend classes", "add methods", "utility functions"],
    fileName: "20_extension_methods.dart"
  },
  {
    id: 21,
    title: "Fibonacci Series",
    description: "Generate Fibonacci sequences using iterative, recursive, and memoization approaches.",
    category: "Problem Solving",
    difficulty: "Beginner",
    topics: ["fibonacci", "recursion", "iteration", "memoization", "algorithms"],
    fileName: "21_fibonacci_series.dart"
  },
  {
    id: 22,
    title: "Palindrome Check",
    description: "Check if strings and numbers are palindromes using various methods.",
    category: "Problem Solving",
    difficulty: "Beginner",
    topics: ["palindrome", "string manipulation", "algorithms"],
    fileName: "22_palindrome_check.dart"
  },
  {
    id: 23,
    title: "String Reversal",
    description: "Learn multiple techniques to reverse strings and solve string problems.",
    category: "Problem Solving",
    difficulty: "Beginner",
    topics: ["string reversal", "string manipulation", "algorithms", "techniques"],
    fileName: "23_string_reversal.dart"
  },
  {
    id: 24,
    title: "Prime Numbers",
    description: "Find and work with prime numbers using various algorithms.",
    category: "Problem Solving",
    difficulty: "Intermediate",
    topics: ["prime numbers", "sieve of Eratosthenes", "optimization", "mathematics"],
    fileName: "24_prime_numbers.dart"
  },
  {
    id: 25,
    title: "Factorial Calculation",
    description: "Calculate factorials using iterative, recursive, and BigInt approaches.",
    category: "Problem Solving",
    difficulty: "Beginner",
    topics: ["factorial", "recursion", "iteration", "BigInt", "mathematics"],
    fileName: "25_factorial_calculation.dart"
  },
  {
    id: 26,
    title: "Array Problems",
    description: "Solve common array manipulation problems and algorithms.",
    category: "Problem Solving",
    difficulty: "Intermediate",
    topics: ["arrays", "sorting", "searching", "manipulation", "algorithms"],
    fileName: "26_array_problems.dart"
  },
  {
    id: 0,
    title: "Quick Reference",
    description: "Quick reference guide with common patterns and syntax.",
    category: "Reference",
    difficulty: "Beginner",
    topics: ["syntax", "patterns", "cheat sheet", "quick reference"],
    fileName: "00_quick_reference.dart"
  }
];

export const categories = [
  "All",
  "Basics",
  "Functions",
  "Collections",
  "OOP",
  "Advanced",
  "Problem Solving",
  "Reference"
];

export const stats = {
  totalLessons: lessons.length,
  totalTopics: [...new Set(lessons.flatMap(l => l.topics))].length,
  categories: categories.length - 1,
  difficulty: {
    beginner: lessons.filter(l => l.difficulty === 'Beginner').length,
    intermediate: lessons.filter(l => l.difficulty === 'Intermediate').length,
    advanced: lessons.filter(l => l.difficulty === 'Advanced').length
  }
};
