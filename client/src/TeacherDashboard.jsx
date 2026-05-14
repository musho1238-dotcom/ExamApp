// TeacherDashboard.jsx - רכיב לניהול תצוגת המורה במערכת

import { useState, useEffect } from 'react';
import { getAllExams } from './api/examService';

const TeacherDashboard = () => {
    // הגדרת משתני מצב (State) עבור רשימת המבחנים, מצב טעינה ושגיאות
    const [exams, setExams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Hook הרץ פעם אחת עם טעינת הרכיב (Mounting) כדי לשלוף את הנתונים
    useEffect(() => {
        const fetchExams = async () => {
            try {
                // קריאה לשירות ה-API המדומה ועדכון המצב בנתונים שהתקבלו
                const data = await getAllExams();
                setExams(data);
            } catch (err) {
                // טיפול במקרה של תקלה בתקשורת עם ה"שרת"
                setError(err.message);
            } finally {
                // הפסקת הצגת הודעת הטעינה בין אם הצלחנו ובין אם נכשלנו
                setLoading(false);
            }
        };
        fetchExams();
    }, []);

    // הצגת הודעה בזמן שהנתונים נמשכים מה-API
    if (loading) return <div className="container mt-4"><p>Loading exams...</p></div>;

    // תצוגה במקרה של שגיאה בשליפת המבחנים
    if (error) return <div className="container mt-4"><p className="text-danger">Error: {error}</p></div>;

    return (
        <div className="container mt-4">
            <h2>Teacher Dashboard</h2>
            <div className="row">
                {/* מעבר על מערך המבחנים ורינדור כרטיס תצוגה לכל מבחן באמצעות פונקציית map */}
                {exams.map(exam => (
                    <div key={exam.id} className="col-md-4 mb-4">
                        <div className="card">
                            <div className="card-body">
                                <h5 className="card-title">{exam.title}</h5>
                                <p className="card-text">Questions: {exam.questions.length}</p>
                                <button className="btn btn-primary">Edit Exam</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TeacherDashboard;