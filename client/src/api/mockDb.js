// mockDb.js - Mock database for E-Test System

export const exams = [
  {
    id: 1,
    title: "Mathematics Quiz",
    questions: [
      {
        id: 1,
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        correctAnswer: "4"
      },
      {
        id: 2,
        question: "What is the square root of 16?",
        options: ["2", "3", "4", "5"],
        correctAnswer: "4"
      }
    ]
  },
  {
    id: 2,
    title: "Science Test",
    questions: [
      {
        id: 1,
        question: "What is the chemical symbol for water?",
        options: ["H2O", "CO2", "O2", "N2"],
        correctAnswer: "H2O"
      },
      {
        id: 2,
        question: "What planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correctAnswer: "Mars"
      }
    ]
  }
];

export const studentScores = [
  {
    studentId: "student1",
    examId: 1,
    score: 80,
    totalQuestions: 2
  },
  {
    studentId: "student2",
    examId: 2,
    score: 100,
    totalQuestions: 2
  }
];