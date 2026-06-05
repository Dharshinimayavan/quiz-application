import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getQuizById, getQuizQuestions, startAttempt, submitAttempt } from '../services/api';

/**
 * Quiz attempt page.
 * - Loads quiz questions
 * - Countdown timer
 * - Collects user answers
 * - Submits and navigates to result page
 */
function QuizAttempt() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({}); // { questionId: selectedOption }
  const [attemptId, setAttemptId] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Submit quiz (called on button click or timer expiry)
  const handleSubmit = useCallback(
    async (auto = false) => {
      if (submitting) return;
      if (!auto && !window.confirm('Are you sure you want to submit the quiz?')) return;

      setSubmitting(true);
      try {
        const payload = {
          attemptId,
          answers: questions.map((q) => ({
            questionId: q.id,
            selectedAnswer: answers[q.id] || '', // empty string if unanswered
          })),
        };
        const res = await submitAttempt(payload);
        navigate('/result', { state: { result: res.data } });
      } catch (err) {
        setError('Failed to submit quiz. Please try again.');
        setSubmitting(false);
      }
    },
    [attemptId, answers, questions, submitting, navigate]
  );

  // Timer countdown
  useEffect(() => {
    if (timeLeft <= 0 || submitting) return;
    const timer = setTimeout(() => {
      if (timeLeft === 1) {
        handleSubmit(true); // auto-submit when time runs out
      } else {
        setTimeLeft((t) => t - 1);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, submitting, handleSubmit]);

  // Initial data load
  useEffect(() => {
    const init = async () => {
      try {
        const [quizRes, questionsRes, attemptRes] = await Promise.all([
          getQuizById(id),
          getQuizQuestions(id),
          startAttempt(id),
        ]);
        setQuiz(quizRes.data);
        setQuestions(questionsRes.data);
        setAttemptId(attemptRes.data.attemptId);
        setTimeLeft(quizRes.data.duration * 60); // convert minutes to seconds
      } catch (err) {
        setError('Failed to load quiz. Please go back and try again.');
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [id]);

  const handleAnswer = (questionId, option) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const answeredCount = Object.keys(answers).length;

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
          <div className="text-center">
            <div className="spinner-border text-primary mb-3" />
            <p>Loading quiz...</p>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="container py-4">
          <div className="alert alert-danger">{error}</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container py-4">
        {/* Quiz header */}
        <div className="d-flex justify-content-between align-items-start mb-4 flex-wrap gap-2">
          <div>
            <h2 className="page-title">{quiz?.title}</h2>
            <p className="text-muted mb-0">
              {answeredCount} of {questions.length} answered
            </p>
          </div>
          <div>
            <span
              className={`badge timer-badge ${
                timeLeft < 60 ? 'bg-danger' : timeLeft < 300 ? 'bg-warning text-dark' : 'bg-success'
              }`}
            >
              ⏱ {formatTime(timeLeft)}
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="progress mb-4" style={{ height: 8 }}>
          <div
            className="progress-bar bg-primary"
            style={{ width: `${(answeredCount / questions.length) * 100}%` }}
          />
        </div>

        {/* Questions */}
        {questions.map((q, index) => (
          <div key={q.id} className="card question-card shadow-sm mb-4">
            <div className="card-body">
              <p className="fw-semibold mb-3">
                <span className="badge bg-primary me-2">Q{index + 1}</span>
                {q.questionText}
              </p>
              <div className="row g-2">
                {[
                  { key: 'A', text: q.optionA },
                  { key: 'B', text: q.optionB },
                  { key: 'C', text: q.optionC },
                  { key: 'D', text: q.optionD },
                ].map((opt) => (
                  <div key={opt.key} className="col-md-6">
                    <label
                      className={`d-flex align-items-center gap-2 option-label w-100 ${
                        answers[q.id] === opt.key ? 'option-selected' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q-${q.id}`}
                        value={opt.key}
                        checked={answers[q.id] === opt.key}
                        onChange={() => handleAnswer(q.id, opt.key)}
                        className="form-check-input"
                      />
                      <span>
                        <strong>{opt.key}.</strong> {opt.text}
                      </span>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Submit button */}
        <div className="d-flex justify-content-between align-items-center mt-2">
          <span className="text-muted small">
            {questions.length - answeredCount} question(s) unanswered
          </span>
          <button
            className="btn btn-success btn-lg px-5"
            onClick={() => handleSubmit(false)}
            disabled={submitting}
          >
            {submitting ? (
              <><span className="spinner-border spinner-border-sm me-2" />Submitting...</>
            ) : 'Submit Quiz ✓'}
          </button>
        </div>
      </div>
    </>
  );
}

export default QuizAttempt;
