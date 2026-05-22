import React, { Suspense, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./styles/shell.css";

const HealthApp = React.lazy(() => import("healthMfe/App"));
const queryClient = new QueryClient();

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Router>
      <div className="app">
        {/* Navigation */}
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              🏥 MACH Health Platform
            </Link>

            <button
              className="hamburger"
              onClick={() => setIsMenuOpen(!isMenuOpen)}>
              ☰
            </button>

            <ul className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
              <li>
                <Link
                  to="/"
                  className="nav-link"
                  onClick={() => setIsMenuOpen(false)}>
                  🎯 Health Goals
                </Link>
              </li>
              <li>
                <a
                  href="http://localhost:3000/api-docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link">
                  📚 API Docs
                </a>
              </li>
              <li>
                <a
                  href="http://localhost:3000/health-goals"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link">
                  🔗 API Endpoint
                </a>
              </li>
            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <main className="main-content">
          <Suspense fallback={<LoadingFallback />}>
            <QueryClientProvider client={queryClient}>
              <Routes>
                <Route path="/" element={<HealthApp />} />
              </Routes>
            </QueryClientProvider>
          </Suspense>
        </main>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-content">
            <p>
              🎯 MACH Health Platform v1.0 | Microservices • API-First •
              Cloud-Native • Headless
            </p>
            <p>
              <a
                href="#"
                onClick={() =>
                  (window.location.href = "http://localhost:3000/api-docs")
                }>
                View API Documentation
              </a>
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

function LoadingFallback() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        gap: "1rem",
      }}>
      <div
        style={{
          width: "40px",
          height: "40px",
          border: "4px solid #f3f3f3",
          borderTop: "4px solid #667eea",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
        }}
      />
      <p style={{ color: "#666" }}>Loading Health Goals...</p>
    </div>
  );
}
