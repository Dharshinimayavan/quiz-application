import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getToken, getRole } from '../services/authService';

/**
 * Public landing/home page.
 */
function Home() {
  const token = getToken();
  const role = getRole();

  return (
    <>
      <Navbar />

      {/* Hero */}
      <div className="bg-primary text-white py-5">
        <div className="container text-center py-4">
          <h1 className="display-4 fw-bold mb-3">Welcome to QuizApp 🎯</h1>
          <p className="lead mb-4">
            Test your knowledge with interactive quizzes across various topics.
            Register now and start learning!
          </p>
          {token ? (
            <Link
              to={role === 'ADMIN' ? '/admin' : '/quizzes'}
              className="btn btn-light btn-lg px-5"
            >
              {role === 'ADMIN' ? 'Go to Admin Dashboard' : 'Browse Quizzes'}
            </Link>
          ) : (
            <div className="d-flex justify-content-center gap-3">
              <Link to="/register" className="btn btn-light btn-lg px-4">Get Started</Link>
              <Link to="/login" className="btn btn-outline-light btn-lg px-4">Login</Link>
            </div>
          )}
        </div>
      </div>

      {/* Features */}
      <div className="container py-5">
        <div className="row g-4 justify-content-center">
          <div className="col-md-4">
            <div className="card h-100 text-center quiz-card shadow-sm p-3">
              <div className="card-body">
                <div className="display-4 mb-3">📚</div>
                <h5 className="card-title fw-bold">Multiple Quizzes</h5>
                <p className="card-text text-muted">
                  Choose from a wide variety of quizzes covering Java, Spring, Data Structures, and more.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 text-center quiz-card shadow-sm p-3">
              <div className="card-body">
                <div className="display-4 mb-3">⏱️</div>
                <h5 className="card-title fw-bold">Timed Challenges</h5>
                <p className="card-text text-muted">
                  Each quiz has a time limit to keep things exciting. Beat the clock!
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 text-center quiz-card shadow-sm p-3">
              <div className="card-body">
                <div className="display-4 mb-3">📊</div>
                <h5 className="card-title fw-bold">Instant Results</h5>
                <p className="card-text text-muted">
                  Get your score immediately after submission. Track your progress over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3 mt-auto">
        <small>© 2024 QuizApp — Built with React & Spring Boot</small>
      </footer>
    </>
  );
}

export default Home;
