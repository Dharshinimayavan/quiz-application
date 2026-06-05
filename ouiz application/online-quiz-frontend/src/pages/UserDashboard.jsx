import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getName } from '../services/authService';
import { getMyResults, getQuizzes } from '../services/api';

/**
 * User dashboard showing stats and recent results.
 */
function UserDashboard() {
  const [results, setResults] = useState([]);
  const [quizCount, setQuizCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const name = getName();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resultsRes, quizzesRes] = await Promise.all([
          getMyResults(),
          getQuizzes(),
        ]);
        setResults(resultsRes.data);
        setQuizCount(quizzesRes.data.length);
      } catch (err) {
        console.error('Dashboard load error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const avgScore = results.length
    ? Math.round(
        results.reduce((sum, r) => sum + (r.score / r.totalQuestions) * 100, 0) /
          results.length
      )
    : 0;

  return (
    <>
      <Navbar />
      <div className="container py-4">
        <div className="mb-4">
          <h2 className="page-title">Welcome back, {name}! 👋</h2>
          <p className="text-muted">Here's a quick overview of your quiz activity.</p>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" />
          </div>
        ) : (
          <>
            {/* Stat cards */}
            <div className="row g-3 mb-4">
              <div className="col-md-4">
                <div className="card stat-card bg-primary text-white p-3 shadow-sm">
                  <div className="d-flex align-items-center gap-3">
                    <div className="display-6">📋</div>
                    <div>
                      <div className="fs-2 fw-bold">{quizCount}</div>
                      <div className="small">Available Quizzes</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card stat-card bg-success text-white p-3 shadow-sm">
                  <div className="d-flex align-items-center gap-3">
                    <div className="display-6">✅</div>
                    <div>
                      <div className="fs-2 fw-bold">{results.length}</div>
                      <div className="small">Quizzes Attempted</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card stat-card bg-warning text-dark p-3 shadow-sm">
                  <div className="d-flex align-items-center gap-3">
                    <div className="display-6">🏆</div>
                    <div>
                      <div className="fs-2 fw-bold">{avgScore}%</div>
                      <div className="small">Average Score</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="d-flex gap-2 mb-4">
              <Link to="/quizzes" className="btn btn-primary">
                Browse Quizzes
              </Link>
            </div>

            {/* Recent results */}
            <h5 className="fw-bold mb-3">Recent Attempts</h5>
            {results.length === 0 ? (
              <div className="alert alert-info">
                You haven't attempted any quizzes yet.{' '}
                <Link to="/quizzes">Start now!</Link>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Quiz</th>
                      <th>Score</th>
                      <th>Percentage</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.slice().reverse().map((r) => {
                      const pct = Math.round((r.score / r.totalQuestions) * 100);
                      return (
                        <tr key={r.attemptId}>
                          <td className="fw-semibold">{r.quizTitle}</td>
                          <td>{r.score} / {r.totalQuestions}</td>
                          <td>
                            <div className="progress" style={{ height: 8, width: 100 }}>
                              <div
                                className={`progress-bar ${pct >= 60 ? 'bg-success' : 'bg-danger'}`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <small>{pct}%</small>
                          </td>
                          <td className="text-muted small">
                            {new Date(r.attemptedAt).toLocaleDateString()}
                          </td>
                          <td>
                            <span className={`badge ${pct >= 60 ? 'bg-success' : 'bg-danger'}`}>
                              {pct >= 60 ? 'Passed' : 'Failed'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}

export default UserDashboard;
