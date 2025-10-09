import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate, useNavigate, useLocation } from 'react-router-dom';
import LoginPage from './pages/authentication/LoginPage';
import RegisterPage from './pages/authentication/RegisterPage';
import LecturerPage from './pages/lecturer/LecturerPage_new';
import LecturerReportsPage from './pages/lecturer/LecturerReportsPage';
import LecturerMonitoringPage from './pages/lecturer/LecturerMonitoringPage';
import LecturerRatingPage from './pages/lecturer/LecturerRatingPage';
import LectureClassManagement from './pages/lecturer/LectureClassManagement'; // ADDED
import StudentPage from './pages/student/StudentPage';
import StudentCourseMaterialsPage from './pages/student/StudentCourseMaterialsPage';
import StudentAssignmentsPage from './pages/student/StudentAssignmentsPage';
import StudentGradesPage from './pages/student/StudentGradesPage';
import StudentMonitoringPage from './pages/student/StudentMonitoringPage';
import StudentRatingPage from './pages/student/StudentRatingPage';
import PRLPageNew from './pages/prl/PRLPage_new';
import PLPage from './pages/pl/PLPage_new';
import PLCoursesPage from './pages/pl/PLCoursesPage';
import PLReportsPage from './pages/pl/PLReportsPage';
import PLMonitoringPage from './pages/pl/PLMonitoringPage';
import PLClassesPage from './pages/pl/PLClassesPage';
import PLLecturesPage from './pages/pl/PLLecturesPage';
import PLRatingPage from './pages/pl/PLRatingPage';
import Footer from './components/footer';
import './App.css';

// Enhanced ProtectedRoute with better debugging
function ProtectedRoute({ children, allowedRoles }) {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');

  // Enhanced token validation
  const user = React.useMemo(() => {
    if (!token) {
      return null;
    }
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      // Check if token is expired
      if (payload.exp && Date.now() >= payload.exp * 1000) {
        localStorage.removeItem('token');
        return null;
      }
      return payload;
    } catch (error) {
      localStorage.removeItem('token');
      return null;
    }
  }, [token]);

  React.useEffect(() => {
    if (!token || !user) {
      navigate('/login', {
        state: {
          from: location,
          error: 'Please log in to access this page'
        }
      });
      return;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
      navigate('/login', {
        state: {
          from: location,
          error: `Access denied. Required role: ${allowedRoles.join(', ')}`
        }
      });
    }
  }, [token, user, allowedRoles, navigate, location]);


  if (!token || !user) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '50vh',
        flexDirection: 'column',
        gap: '20px'
      }}>
        <div className="loading-spinner" style={{
          width: '40px',
          height: '40px',
          border: '4px solid #f3f3f3',
          borderTop: '4px solid #7b1fa2',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
        <p style={{ color: '#7b1fa2' }}>Checking authentication...</p>
      </div>
    );
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '50vh',
        flexDirection: 'column',
        gap: '20px'
      }}>
        <h2 style={{ color: '#d32f2f' }}>Access Denied</h2>
        <p>You don't have permission to access this page.</p>
        <button 
          onClick={() => navigate('/')}
          style={{
            padding: '10px 20px',
            background: '#7b1fa2',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Go Home
        </button>
      </div>
    );
  }

  return children;
}

// Enhanced Home component
function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  
  React.useEffect(() => {
    if (token) {
      try {
        const user = JSON.parse(atob(token.split('.')[1]));
        const roleRoutes = {
          'student': '/student',
          'lecturer': '/lecturer', 
          'principal_lecturer': '/prl',
          'program_leader': '/pl'
        };
        const redirectTo = roleRoutes[user.role];
        if (redirectTo) {
          navigate(redirectTo, { replace: true });
        }
      } catch (error) {
        localStorage.removeItem('token');
      }
    }
  }, [token, navigate]);

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 50%, #e1bee7 100%)',
      padding: '40px 20px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* University Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ fontSize: '4rem', marginBottom: '10px' }}>🎓</div>
          <h1 style={{ 
            color: '#7b1fa2',
            fontSize: '3rem',
            fontWeight: '300',
            margin: '0 0 10px 0'
          }}>
            Limkokwing University
          </h1>
          <p style={{ 
            fontSize: '1.2rem',
            color: '#666',
            fontStyle: 'italic',
            margin: '0 0 30px 0'
          }}>
            Faculty Reporting System
          </p>
        </div>

        {/* Main System Overview */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '24px',
          padding: '50px',
          boxShadow: '0 20px 60px rgba(156, 39, 176, 0.15)',
          marginBottom: '40px'
        }}>
          <h2 style={{ 
            textAlign: 'center', 
            color: '#7b1fa2',
            fontSize: '2.5rem',
            marginBottom: '10px'
          }}>
            Academic Reporting Made Simple
          </h2>
          <p style={{ 
            textAlign: 'center',
            fontSize: '1.2rem',
            color: '#666',
            marginBottom: '50px',
            maxWidth: '800px',
            margin: '0 auto 50px auto'
          }}>
            Streamlined lecture documentation, comprehensive monitoring, and data-driven insights for LUCT faculty
          </p>

          {/* Role Selection Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '30px',
            marginBottom: '50px'
          }}>
            {[
              {
                role: "Student",
                icon: "🎓",
                desc: "Access learning materials and track progress",
                color: "#4CAF50",
                features: ["Course Materials", "Grade Tracking", "Lecture Ratings"]
              },
              {
                role: "Lecturer",
                icon: "", 
                desc: "Submit reports and manage class activities",
                color: "#2196F3",
                features: ["Lecture Reporting", "Attendance Tracking", "Class Management"]
              },
              {
                role: "Principal Lecturer",
                icon: "",
                desc: "Review reports and ensure quality standards",
                color: "#FF9800",
                features: ["Report Oversight", "Quality Control", "Faculty Feedback"]
              },
              {
                role: "Program Leader",
                icon: "",
                desc: "Strategic oversight and program analytics",
                color: "#9C27B0",
                features: ["Program Analytics", "Performance Metrics", "Strategic Planning"]
              }
            ].map((role, index) => (
              <div 
                key={index}
                style={{
                  padding: '30px 25px',
                  background: `linear-gradient(135deg, ${role.color}15 0%, ${role.color}08 100%)`,
                  border: `2px solid ${role.color}20`,
                  borderRadius: '20px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  ':hover': {
                    transform: 'translateY(-5px)',
                    borderColor: `${role.color}40`,
                    boxShadow: `0 10px 30px ${role.color}20`
                  }
                }}
                onClick={() => navigate('/login')}
              >
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '20px'
                }}>
                  {role.icon}
                </div>
                <h3 style={{ 
                  color: role.color,
                  marginBottom: '15px',
                  fontSize: '1.4rem'
                }}>
                  {role.role}
                </h3>
                <p style={{ 
                  color: '#666',
                  marginBottom: '20px',
                  lineHeight: '1.5'
                }}>
                  {role.desc}
                </p>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  alignItems: 'center'
                }}>
                  {role.features.map((feature, i) => (
                    <span key={i} style={{
                      color: role.color,
                      fontSize: '14px',
                      fontWeight: '500'
                    }}>
                      ✓ {feature}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* System Workflow */}
          <div style={{ marginBottom: '50px' }}>
            <h3 style={{ 
              textAlign: 'center',
              color: '#7b1fa2',
              marginBottom: '40px',
              fontSize: '1.8rem'
            }}>
              How It Works
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '20px'
            }}>
              {[
                { step: "1", title: "Report", desc: "Lecturers submit detailed lecture documentation", icon: "" },
                { step: "2", title: "Review", desc: "Principal Lecturers provide quality feedback", icon: "" },
                { step: "3", title: "Analyze", desc: "Program Leaders access comprehensive insights", icon: "" },
                { step: "4", title: "Improve", desc: "Data-driven decisions enhance education quality", icon: "" }
              ].map((step, index) => (
                <div key={index} style={{
                  textAlign: 'center',
                  padding: '25px 20px'
                }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    background: 'linear-gradient(135deg, #7b1fa2 0%, #ab47bc 100%)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '1.2rem',
                    margin: '0 auto 15px auto'
                  }}>
                    {step.step}
                  </div>
                  <div style={{ fontSize: '2rem', marginBottom: '10px' }}>
                    {step.icon}
                  </div>
                  <h4 style={{ 
                    color: '#7b1fa2',
                    marginBottom: '10px'
                  }}>
                    {step.title}
                  </h4>
                  <p style={{ 
                    color: '#666',
                    fontSize: '14px',
                    lineHeight: '1.5',
                    margin: 0
                  }}>
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div style={{ textAlign: 'center' }}>
            <button 
              onClick={() => navigate('/login')}
              style={{
                padding: '18px 45px',
                background: 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
                color: 'white',
                borderRadius: '50px',
                border: 'none',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: '0 8px 25px rgba(171, 71, 188, 0.3)',
                transition: 'all 0.3s ease',
                ':hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 35px rgba(171, 71, 188, 0.4)'
                }
              }}
            >
              Begin Your Academic Journey
            </button>
            <p style={{ 
              color: '#666',
              marginTop: '20px',
              fontSize: '14px'
            }}>
              Secure login for LUCT faculty and students
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          textAlign: 'center'
        }}>
          {[
            { label: "Active Courses", value: "89", icon: "" },
            { label: "Weekly Reports", value: "247", icon: "" },
            { label: "Faculty Members", value: "156", icon: "" },
            { label: "Student Satisfaction", value: "4.3/5", icon: "" }
          ].map((stat, index) => (
            <div key={index} style={{
              background: 'rgba(255, 255, 255, 0.8)',
              padding: '25px 20px',
              borderRadius: '16px',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>
                {stat.icon}
              </div>
              <div style={{ 
                fontSize: '2rem',
                fontWeight: 'bold',
                color: '#7b1fa2',
                marginBottom: '5px'
              }}>
                {stat.value}
              </div>
              <div style={{ color: '#666', fontSize: '14px' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* Enhanced routes with proper role protection */}
          <Route path="/lecturer" element={
            <ProtectedRoute allowedRoles={['lecturer']}>
              <LecturerPage />
            </ProtectedRoute>
          } />

          <Route path="/lecturer/reports" element={
            <ProtectedRoute allowedRoles={['lecturer']}>
              <LecturerReportsPage />
            </ProtectedRoute>
          } />

          <Route path="/lecturer/monitoring" element={
            <ProtectedRoute allowedRoles={['lecturer']}>
              <LecturerMonitoringPage />
            </ProtectedRoute>
          } />

          <Route path="/lecturer/rating" element={
            <ProtectedRoute allowedRoles={['lecturer']}>
              <LecturerRatingPage />
            </ProtectedRoute>
          } />

          {/* NEW CLASS MANAGEMENT ROUTE */}
          <Route path="/lecturer/classes" element={
            <ProtectedRoute allowedRoles={['lecturer']}>
              <LectureClassManagement />
            </ProtectedRoute>
          } />
          
          <Route path="/student" element={
            <ProtectedRoute allowedRoles={['student']}>
              <StudentPage />
            </ProtectedRoute>
          } />

          <Route path="/student/course-materials" element={
            <ProtectedRoute allowedRoles={['student']}>
              <StudentCourseMaterialsPage />
            </ProtectedRoute>
          } />

          <Route path="/student/assignments" element={
            <ProtectedRoute allowedRoles={['student']}>
              <StudentAssignmentsPage />
            </ProtectedRoute>
          } />

          <Route path="/student/grades" element={
            <ProtectedRoute allowedRoles={['student']}>
              <StudentGradesPage />
            </ProtectedRoute>
          } />

          <Route path="/student/monitoring" element={
            <ProtectedRoute allowedRoles={['student']}>
              <StudentMonitoringPage />
            </ProtectedRoute>
          } />

          <Route path="/student/rating" element={
            <ProtectedRoute allowedRoles={['student']}>
              <StudentRatingPage />
            </ProtectedRoute>
          } />
          
          <Route path="/prl" element={
            <ProtectedRoute allowedRoles={['prl', 'principal_lecturer']}>
<PRLPageNew />
            </ProtectedRoute>
          } />
          
          <Route path="/pl" element={
            <ProtectedRoute allowedRoles={['pl', 'program_leader']}>
              <PLPage />
            </ProtectedRoute>
          } />

          {/* PL SUB-ROUTES */}
          <Route path="/pl/courses" element={
            <ProtectedRoute allowedRoles={['pl', 'program_leader']}>
              <PLCoursesPage />
            </ProtectedRoute>
          } />

          <Route path="/pl/reports" element={
            <ProtectedRoute allowedRoles={['pl', 'program_leader']}>
              <PLReportsPage />
            </ProtectedRoute>
          } />

          <Route path="/pl/monitoring" element={
            <ProtectedRoute allowedRoles={['pl', 'program_leader']}>
              <PLMonitoringPage />
            </ProtectedRoute>
          } />

          <Route path="/pl/classes" element={
            <ProtectedRoute allowedRoles={['pl', 'program_leader']}>
              <PLClassesPage />
            </ProtectedRoute>
          } />

          <Route path="/pl/lectures" element={
            <ProtectedRoute allowedRoles={['pl', 'program_leader']}>
              <PLLecturesPage />
            </ProtectedRoute>
          } />

          <Route path="/pl/rating" element={
            <ProtectedRoute allowedRoles={['pl', 'program_leader']}>
              <PLRatingPage />
            </ProtectedRoute>
          } />
          
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
      <Footer />
    </div>
  );
}

export default App;