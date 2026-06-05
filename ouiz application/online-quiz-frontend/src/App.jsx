import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/UserDashboard';
import QuizList from './pages/QuizList';
import QuizAttempt from './pages/QuizAttempt';
import Result from './pages/Result';
import AdminDashboard from './pages/AdminDashboard';
import ManageQuiz from './pages/ManageQuiz';
import ManageQuestion from './pages/ManageQuestion';

// Auth helpers
import { getToken, getRole } from './services/authService';

/** Protected route – redirects to login if not authenticated. */
function PrivateRoute({ children }) {
  return getToken() ? children : <Navigate to="/login" replace />;
}

/** Admin route – redirects to dashboard if not ADMIN. */
function AdminRoute({ children }) {
  const role = getRole();
  if (!getToken()) return <Navigate to="/login" replace />;
  if (role !== 'ADMIN') return <Navigate to="/dashboard" replace />;
  return children;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User protected */}
        <Route path="/dashboard" element={<PrivateRoute><UserDashboard /></PrivateRoute>} />
        <Route path="/quizzes" element={<PrivateRoute><QuizList /></PrivateRoute>} />
        <Route path="/quiz/:id" element={<PrivateRoute><QuizAttempt /></PrivateRoute>} />
        <Route path="/result" element={<PrivateRoute><Result /></PrivateRoute>} />

        {/* Admin protected */}
        <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
        <Route path="/admin/quiz/new" element={<AdminRoute><ManageQuiz /></AdminRoute>} />
        <Route path="/admin/quiz/edit/:id" element={<AdminRoute><ManageQuiz /></AdminRoute>} />
        <Route path="/admin/quiz/:quizId/questions" element={<AdminRoute><ManageQuestion /></AdminRoute>} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
