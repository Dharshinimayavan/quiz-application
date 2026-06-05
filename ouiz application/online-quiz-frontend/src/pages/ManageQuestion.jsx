import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import {
  getQuizById,
  getQuizQuestions,
  adminCreateQuestion,
  adminUpdateQuestion,
  adminDeleteQuestion,
} from '../services/api';

const EMPTY_FORM = {
  questionText: '',
  optionA: '',
  optionB: '',
  optionC: '',
  optionD: '',
  correctAnswer: 'A',
};

/**
 * Admin page to add/edit/delete questions for a specific quiz.
 */
function ManageQuestion() {
  const { quizId } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadData = async () => {
    try {
      const [quizRes, qRes] = await Promise.all([
        getQuizById(quizId),
        getQuizQuestions(quizId),
      ]);
      setQuiz(quizRes.data);
      setQuestions(qRes.data);
    } catch {
      setError('Failed to load quiz data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, [quizId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleEdit = (q) => {
    setEditingId(q.id);
    setForm({
      questionText: q.questionText,
      optionA: q.optionA,
      optionB: q.optionB,
      optionC: q.optionC,
      optionD: q.optionD,
      correctAnswer: q.correctAnswer,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);
    try {
      const payload = { ...form, quizId: Number(quizId) };
      if (editingId) {
        await adminUpdateQuestion(editingId, payload);
        setSuccess('Question updated!');
      } else {
        await adminCreateQuestion(payload);
        setSuccess('Question added!');
      }
      handleReset();
      await loadData();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save question.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this question?')) return;
    try {
      await adminDeleteQuestion(id);
      setQuestions((prev) => prev.filter((q) => q.id !== id));
      setSuccess('Question deleted.');
      setTimeout(() => setSuccess(''), 3000);
    } catch {
      alert('Failed to delete question.');
    }
  };

  return (
    <>
      <Navbar />
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
          <div>
            <h4 className="page-title fw-bold mb-0">
              ❓ Questions for: {quiz?.title}
            </h4>
            <small className="text-muted">{questions.length} question(s) added</small>
          </div>
          <Link to="/admin" className="btn btn-sm btn-outline-secondary">← Back to Dashboard</Link>
        </div>

        {/* Add / Edit form */}
        <div className="card shadow-sm p-4 mb-4">
          <h5 className="fw-bold mb-3">{editingId ? 'Edit Question' : 'Add New Question'}</h5>

          {error && <div className="alert alert-danger py-2">{error}</div>}
          {success && <div className="alert alert-success py-2">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Question Text *</label>
              <textarea
                name="questionText"
                className="form-control"
                rows={2}
                placeholder="Enter the question..."
                value={form.questionText}
                onChange={handleChange}
                required
              />
            </div>
            <div className="row g-3 mb-3">
              {['A', 'B', 'C', 'D'].map((letter) => (
                <div key={letter} className="col-md-6">
                  <label className="form-label fw-semibold">Option {letter} *</label>
                  <input
                    type="text"
                    name={`option${letter}`}
                    className="form-control"
                    placeholder={`Option ${letter}`}
                    value={form[`option${letter}`]}
                    onChange={handleChange}
                    required
                  />
                </div>
              ))}
            </div>
            <div className="mb-4">
              <label className="form-label fw-semibold">Correct Answer *</label>
              <select
                name="correctAnswer"
                className="form-select"
                value={form.correctAnswer}
                onChange={handleChange}
                required
              >
                {['A', 'B', 'C', 'D'].map((l) => (
                  <option key={l} value={l}>Option {l}</option>
                ))}
              </select>
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? (
                  <><span className="spinner-border spinner-border-sm me-2" />{editingId ? 'Updating...' : 'Adding...'}</>
                ) : editingId ? 'Update Question' : 'Add Question'}
              </button>
              {editingId && (
                <button type="button" className="btn btn-outline-secondary" onClick={handleReset}>
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Questions list */}
        {loading ? (
          <div className="text-center py-3"><div className="spinner-border text-primary" /></div>
        ) : questions.length === 0 ? (
          <div className="alert alert-info">No questions yet. Add your first question above!</div>
        ) : (
          questions.map((q, i) => (
            <div key={q.id} className="card question-card shadow-sm mb-3">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <p className="fw-semibold mb-0">
                    <span className="badge bg-primary me-2">Q{i + 1}</span>
                    {q.questionText}
                  </p>
                  <div className="d-flex gap-2 ms-2">
                    <button
                      className="btn btn-sm btn-outline-warning"
                      onClick={() => handleEdit(q)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(q.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <div className="row g-1">
                  {[
                    { k: 'A', v: q.optionA },
                    { k: 'B', v: q.optionB },
                    { k: 'C', v: q.optionC },
                    { k: 'D', v: q.optionD },
                  ].map(({ k, v }) => (
                    <div key={k} className="col-md-6">
                      <span
                        className={`d-block px-2 py-1 rounded small ${
                          q.correctAnswer === k
                            ? 'bg-success text-white fw-semibold'
                            : 'bg-light'
                        }`}
                      >
                        {k}. {v}
                        {q.correctAnswer === k && ' ✓'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default ManageQuestion;
