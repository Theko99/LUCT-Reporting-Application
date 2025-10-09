import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const token = localStorage.getItem("token");
  const user = token ? JSON.parse(atob(token.split(".")[1])) : null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">
          LUCT Reporting
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {!user ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">
                    Register
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <span className="nav-link">Hello, {user.name}</span>
                </li>

                {/* Student menu */}
                {user.role === "student" && (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/student">
                        Dashboard
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/student/monitoring">
                        Monitoring
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/student/rating">
                        Rating
                      </Link>
                    </li>
                  </>
                )}

                {/* Lecturer menu */}
                {user.role === "lecturer" && (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/lecturer">
                        Dashboard
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/lecturer/reports">
                        Reports
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/lecturer/monitoring">
                        Monitoring
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/lecturer/rating">
                        Rating
                      </Link>
                    </li>
                  </>
                )}

                {/* PRL menu */}
                {user.role === "prl" && (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/prl/courses">
                        Courses
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/prl/reports">
                        Reports
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/prl/monitoring">
                        Monitoring
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/prl/rating">
                        Rating
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/prl/classes">
                        Classes
                      </Link>
                    </li>
                  </>
                )}

                {/* Program Leader menu */}
                {user.role === "pl" && (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/pl/courses">
                        Courses
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/pl/reports">
                        Reports
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/pl/monitoring">
                        Monitoring
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/pl/classes">
                        Classes
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/pl/lectures">
                        Lectures
                      </Link>
                    </li>
                  </>
                )}

                <li className="nav-item">
                  <button
                    className="btn btn-sm btn-light ms-2"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
