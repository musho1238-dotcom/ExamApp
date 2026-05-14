// examService.js - שירות המדמה קריאות API עבור מערכת המבחנים

import { exams, studentScores } from './mockDb.js';

// פונקציית עזר ליצירת השהיה (Delay) כדי לדמות זמן תגובה של שרת אמיתי
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// שליפת כל המבחנים הקיימים במערכת
export const getAllExams = async () => {
    await delay(500); // דימוי המתנה לקבלת נתונים מהרשת
    return [...exams];
};

// שליפת מבחן ספציפי לפי מזהה (ID) עם טיפול בשגיאה במידה ולא נמצא
export const getExamById = async (id) => {
    await delay(300);
    const exam = exams.find(exam => exam.id === parseInt(id));
    if (!exam) throw new Error('Exam not found');
    return { ...exam };
};

// יצירת מבחן חדש, הוספתו למאגר הנתונים המדומה והחזרת האובייקט שנוצר
export const createExam = async (exam) => {
    await delay(700);
    const newExam = {
        id: exams.length + 1, // יצירת מזהה רץ פשוט
        ...exam
    };
    exams.push(newExam);
    return { ...newExam };
};

// שליפת כל ציוני הסטודנטים שנשמרו במערכת
export const getStudentScores = async () => {
    await delay(400);
    return [...studentScores];
};

// שמירת ציון חדש של סטודנט במאגר
export const submitScore = async (score) => {
    await delay(600);
    studentScores.push(score);
    return score;
};