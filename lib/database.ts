import Database from 'better-sqlite3';
import path from 'path';

// Create database connection
const dbPath = path.join(process.cwd(), 'evaluations.db');
const db = new Database(dbPath);

// Initialize database schema
export function initDatabase() {
  // Create evaluations table
  db.exec(`
    CREATE TABLE IF NOT EXISTS evaluations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      lesson_id INTEGER NOT NULL,
      lesson_title TEXT NOT NULL,
      rating INTEGER NOT NULL,
      understanding TEXT NOT NULL,
      difficulty TEXT NOT NULL,
      completion_time TEXT,
      comments TEXT,
      code_sample TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create lesson_progress table
  db.exec(`
    CREATE TABLE IF NOT EXISTS lesson_progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_email TEXT NOT NULL,
      lesson_id INTEGER NOT NULL,
      completed BOOLEAN DEFAULT 0,
      completed_at DATETIME,
      UNIQUE(user_email, lesson_id)
    )
  `);

  console.log('✅ Database initialized successfully');
}

// Insert evaluation
export function insertEvaluation(data: {
  name: string;
  email: string;
  lesson_id: number;
  lesson_title: string;
  rating: number;
  understanding: string;
  difficulty: string;
  completion_time?: string;
  comments?: string;
  code_sample?: string;
}) {
  const stmt = db.prepare(`
    INSERT INTO evaluations (
      name, email, lesson_id, lesson_title, rating, 
      understanding, difficulty, completion_time, comments, code_sample
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  return stmt.run(
    data.name,
    data.email,
    data.lesson_id,
    data.lesson_title,
    data.rating,
    data.understanding,
    data.difficulty,
    data.completion_time || null,
    data.comments || null,
    data.code_sample || null
  );
}

// Get all evaluations
export function getAllEvaluations() {
  const stmt = db.prepare('SELECT * FROM evaluations ORDER BY created_at DESC');
  return stmt.all();
}

// Get evaluations by lesson
export function getEvaluationsByLesson(lesson_id: number) {
  const stmt = db.prepare('SELECT * FROM evaluations WHERE lesson_id = ? ORDER BY created_at DESC');
  return stmt.all(lesson_id);
}

// Get user's evaluations
export function getUserEvaluations(email: string) {
  const stmt = db.prepare('SELECT * FROM evaluations WHERE email = ? ORDER BY created_at DESC');
  return stmt.all(email);
}

// Update lesson progress
export function updateLessonProgress(email: string, lesson_id: number, completed: boolean) {
  const stmt = db.prepare(`
    INSERT INTO lesson_progress (user_email, lesson_id, completed, completed_at)
    VALUES (?, ?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(user_email, lesson_id) 
    DO UPDATE SET completed = ?, completed_at = CURRENT_TIMESTAMP
  `);
  
  return stmt.run(email, lesson_id, completed ? 1 : 0, completed ? 1 : 0);
}

// Get user progress
export function getUserProgress(email: string) {
  const stmt = db.prepare('SELECT * FROM lesson_progress WHERE user_email = ?');
  return stmt.all(email);
}

// Get statistics
export function getStatistics() {
  const totalEvaluations = db.prepare('SELECT COUNT(*) as count FROM evaluations').get() as { count: number };
  const avgRating = db.prepare('SELECT AVG(rating) as avg FROM evaluations').get() as { avg: number };
  const totalUsers = db.prepare('SELECT COUNT(DISTINCT email) as count FROM evaluations').get() as { count: number };
  
  return {
    totalEvaluations: totalEvaluations.count,
    averageRating: avgRating.avg ? avgRating.avg.toFixed(2) : 0,
    totalUsers: totalUsers.count
  };
}

// Initialize database on import
initDatabase();

export default db;
