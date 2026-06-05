import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { adminCreateQuiz, adminUpdateQuiz, getQuizById } from '../services/api';

/**
 * Create or Edit quiz page (admin).
 * Uses the URL param :id to determine create vs edit mode.
 */
function ManageQuiz() {
  const { id } = useParams(); // present only in edit mode
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({ title: '', description: '', duration: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEdit);

  useEffect(() => {
    if (isEdit) {
      getQuizById(id)
        .then((res) => {
          setForm({
            title: res.data.title,
            description: res.data.description || '',
            duration: res.data.duration,
          });
        })
        .catch(() => setError('Failed to load quiz data.'))
        .finally(() => setInitialLoading(false));
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isEdit) {
        await adminUpdateQuiz(id, form);
      } else {
        await adminCreateQuiz(form);
      }
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save quiz.');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <>
        <Navbar />
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border text-primary" />
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container py-4">
        <div className="row justify-content-center">
          <div className="col-md-7">
            <div className="card shadow-sm p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold mb-0">
                  {isEdit ? '✏️ Edit Quiz' : '➕ Create New Quiz'}
                </h4>
                <Link to="/admin" className="btn btn-sm btn-outline-secondary">
                  ← Back
                </Link>
              </div>

              {error && <div className="alert alert-danger py-2">{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Quiz Title *</label>
                  <input
                    type="text"
                    name="title"
                    className="form-control"
                    placeholder="e.g. Java Basics"
                    value={form.title}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea
                    name="description"
                    className="form-control"
                    rows={3}
                    placeholder="Brief description of the quiz..."
                    value={form.description}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label fw-semibold">Duration (minutes) *</label>
                  <input
                    type="number"
                    name="duration"
                    className="form-control"
                    placeholder="e.g. 15"
                    min={1}
                    value={form.duration}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? (
                      <><span className="spinner-border spinner-border-sm me-2" />{isEdit ? 'Updating...' : 'Creating...'}</>
                    ) : isEdit ? 'Update Quiz' : 'Create Quiz'}
                  </button>
                  <Link to="/admin" className="btn btn-outline-secondary">Cancel</Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ManageQuiz;
