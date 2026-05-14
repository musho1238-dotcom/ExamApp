// StudentPortal.jsx

import { useState } from 'react';
import { getExamById } from './api/examService';

const StudentPortal = () => {
  const [examId, setExamId] = useState('');
  const [exam, setExam] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleStartExam = async () => {
    if (!examId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await getExamById(examId);
      setExam(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Student Portal</h2>
      <div className="mb-3">
        <label htmlFor="examId" className="form-label">Enter Exam ID to Start</label>
        <input
          type="text"
          className="form-control"
          id="examId"
          value={examId}
          onChange={(e) => setExamId(e.target.value)}
          placeholder="e.g., 1"
        />
      </div>
      <button className="btn btn-primary" onClick={handleStartExam} disabled={loading}>
        {loading ? 'Starting...' : 'Start Exam'}
      </button>
      {error && <p className="text-danger mt-2">Error: {error}</p>}
      {exam && (
        <div className="mt-4">
          <h3>{exam.title}</h3>
          <p>Ready to take the exam!</p>
        </div>
      )}
    </div>
  );
};

export default StudentPortal;