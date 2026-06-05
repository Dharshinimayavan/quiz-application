import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

/**
 * Result page – shown after quiz submission.
 * Receives result data via router state.
 */
function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result;

  if (!result) {
    // Guard: if navigated here without result data
    return (
      <>
        <Navbar />
        <div className="container py-5 text-center">
          <p>No result data found.</p>
          <Link to="/quizzes" className="btn btn-primary">Back to Quizzes</Link>
        </div>
      </>
    );
  }

  const percentage = result.totalQuestions > 0
    ? Math.round((result.score / result.totalQuestions) * 100)
    : 0;

  const passed = percentage >= 60;

  return (
    <>
      <Navbar />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow text-center p-4">
              {/* Score circle */}
              <div
                className="result-circle mx-auto mb-3"
                style={{
                  background: passed
                    ? 'linear-gradient(135deg, #28a745, #20c997)'
                    : 'linear-gradient(135deg, #dc3545, #fd7e14)',
                  color: '#fff',
                }}
              >
                {percentage}%
              </div>

              <h3 className="fw-bold mb-1">
                {passed ? '🎉 Congratulations!' : '😔 Better Luck Next Time'}
              </h3>
              <p className="text-muted mb-4">
                {passed
                  ? 'You passed the quiz!'
                  : 'You did not pass. Keep practicing!'}
              </p>

              {/* Details */}
              <div className="table-responsive mb-4">
                <table className="table table-bordered text-start">
                  <tbody>
                    <tr>
                      <td className="fw-semibold">Quiz</td>
                      <td>{result.quizTitle}</td>
                    </tr>
                    <tr>
                      <td className="fw-semibold">Your Score</td>
                      <td>{result.score} / {result.totalQuestions}</td>
                    </tr>
                    <tr>
                      <td className="fw-semibold">Percentage</td>
                      <td>
                        <span className={`badge fs-6 ${passed ? 'bg-success' : 'bg-danger'}`}>
                          {percentage}%
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="fw-semibold">Status</td>
                      <td>
                        <span className={`badge ${passed ? 'bg-success' : 'bg-danger'}`}>
                          {passed ? 'PASSED' : 'FAILED'}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Actions */}
              <div className="d-flex gap-2 justify-content-center flex-wrap">
                <Link to="/quizzes" className="btn btn-primary">
                  Try Another Quiz
                </Link>
                <Link to="/dashboard" className="btn btn-outline-secondary">
                  View Dashboard
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Result;
