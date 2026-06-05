import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getQuizzes } from '../services/api';

/**
 * Lists all available quizzes for the logged-in user.
 */
function QuizList() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getQuizzes()
      .then((res) => setQuizzes(res.data))
      .catch(() => setError('Failed to load quizzes. Please try again.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />
      <div className="container py-4">
        <div className="mb-4">
          <h2 className="page-title">Available Quizzes 📚</h2>
          <p className="text-muted">Pick a quiz and challenge yourself!</p>
        </div>

        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" />
          </div>
        )}

        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && quizzes.length === 0 && (
          <div className="alert alert-info">No quizzes available yet. Check back later!</div>
        )}

        <div className="row g-4">
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="col-md-6 col-lg-4">
              <div className="card quiz-card shadow-sm h-100">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold">{quiz.title}</h5>
                  <p className="card-text text-muted flex-grow-1">
                    {quiz.description || 'No description provided.'}
                  </p>
                  <div className="d-flex gap-2 mt-3 mb-3">
                    <span className="badge bg-primary">
                      ⏱ {quiz.duration} min
                    </span>
                    <span className="badge bg-secondary">
                      ❓ {quiz.questionCount} questions
                    </span>
                  </div>
                  <Link
                    to={`/quiz/${quiz.id}`}
                    className="btn btn-primary mt-auto"
                  >
                    Start Quiz →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default QuizList;
