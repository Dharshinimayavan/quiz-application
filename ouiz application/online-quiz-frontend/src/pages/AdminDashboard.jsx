import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import {
  getQuizzes,
  adminDeleteQuiz,
  adminGetUsers,
  adminGetResults,
  getQuizQuestions,
} from '../services/api';

/**
 * Admin dashboard with tabs for Quizzes, Questions (per quiz), Users, and Results.
 */
function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('quizzes');

  const [quizzes, setQuizzes] = useState([]);
  const [users, setUsers] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [qRes, uRes, rRes] = await Promise.all([
          getQuizzes(),
          adminGetUsers(),
          adminGetResults(),
        ]);
        setQuizzes(qRes.data);
        setUsers(uRes.data);
        setResults(rRes.data);
      } catch (err) {
        console.error('Admin data load error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const handleDeleteQuiz = async (id) => {
    if (!window.confirm('Delete this quiz? All related questions will also be removed.')) return;
    try {
      await adminDeleteQuiz(id);
      setQuizzes((prev) => prev.filter((q) => q.id !== id));
      setMessage('Quiz deleted successfully.');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      alert('Failed to delete quiz.');
    }
  };

  return (
    <>
      <Navbar />
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
          <div>
            <h2 className="page-title">Admin Dashboard 🛠️</h2>
            <p className="text-muted mb-0">Manage quizzes, questions, users, and results.</p>
          </div>
          <Link to="/admin/quiz/new" className="btn btn-primary">
            + Create New Quiz
          </Link>
        </div>

        {message && <div className="alert alert-success py-2">{message}</div>}

        {/* Stat row */}
        <div className="row g-3 mb-4">
          {[
            { label: 'Quizzes', value: quizzes.length, color: 'primary', icon: '📋' },
            { label: 'Users', value: users.length, color: 'success', icon: '👥' },
            { label: 'Attempts', value: results.length, color: 'warning', icon: '📊' },
          ].map((s) => (
            <div key={s.label} className="col-md-4">
              <div className={`card stat-card bg-${s.color} text-white p-3 shadow-sm`}>
                <div className="d-flex align-items-center gap-3">
                  <div className="display-6">{s.icon}</div>
                  <div>
                    <div className="fs-2 fw-bold">{s.value}</div>
                    <div className="small">{s.label}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <ul className="nav nav-tabs mb-3">
          {['quizzes', 'users', 'results'].map((tab) => (
            <li key={tab} className="nav-item">
              <button
                className={`nav-link text-capitalize ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            </li>
          ))}
        </ul>

        {loading ? (
          <div className="text-center py-4">
            <div className="spinner-border text-primary" />
          </div>
        ) : (
          <>
            {/* ---- Quizzes tab ---- */}
            {activeTab === 'quizzes' && (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Title</th>
                      <th>Duration</th>
                      <th>Questions</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quizzes.length === 0 ? (
                      <tr><td colSpan={5} className="text-center text-muted">No quizzes yet.</td></tr>
                    ) : quizzes.map((q, i) => (
                      <tr key={q.id}>
                        <td>{i + 1}</td>
                        <td className="fw-semibold">{q.title}</td>
                        <td>{q.duration} min</td>
                        <td>
                          <span className="badge bg-secondary">{q.questionCount}</span>
                        </td>
                        <td>
                          <div className="d-flex gap-2">
                            <Link
                              to={`/admin/quiz/${q.id}/questions`}
                              className="btn btn-sm btn-outline-primary"
                            >
                              Questions
                            </Link>
                            <Link
                              to={`/admin/quiz/edit/${q.id}`}
                              className="btn btn-sm btn-outline-warning"
                            >
                              Edit
                            </Link>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDeleteQuiz(q.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* ---- Users tab ---- */}
            {activeTab === 'users' && (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u, i) => (
                      <tr key={u.id}>
                        <td>{i + 1}</td>
                        <td className="fw-semibold">{u.name}</td>
                        <td>{u.email}</td>
                        <td>
                          <span className={`badge ${u.role === 'ADMIN' ? 'bg-danger' : 'bg-success'}`}>
                            {u.role}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* ---- Results tab ---- */}
            {activeTab === 'results' && (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>User</th>
                      <th>Quiz</th>
                      <th>Score</th>
                      <th>%</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.length === 0 ? (
                      <tr><td colSpan={7} className="text-center text-muted">No attempts yet.</td></tr>
                    ) : results.map((r, i) => {
                      const pct = r.totalQuestions > 0
                        ? Math.round((r.score / r.totalQuestions) * 100)
                        : 0;
                      return (
                        <tr key={r.attemptId}>
                          <td>{i + 1}</td>
                          <td>{r.userName}<br /><small className="text-muted">{r.userEmail}</small></td>
                          <td className="fw-semibold">{r.quizTitle}</td>
                          <td>{r.score} / {r.totalQuestions}</td>
                          <td>{pct}%</td>
                          <td className="small text-muted">
                            {new Date(r.attemptedAt).toLocaleDateString()}
                          </td>
                          <td>
                            <span className={`badge ${pct >= 60 ? 'bg-success' : 'bg-danger'}`}>
                              {pct >= 60 ? 'Pass' : 'Fail'}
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

export default AdminDashboard;
