import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { exportRatingsToExcel } from '../../utilis/excelExport';

const LecturerRatingPage = () => {
  const [ratings, setRatings] = useState([]);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('myRatings');
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchRatings = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/lecturer/rating', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setRatings(res.data);
        setError('');
      } catch (err) {
        setError('Failed to fetch ratings');
        setRatings(getSampleData());
      } finally {
        setLoading(false);
      }
    };
    fetchRatings();
  }, []);

  const getSampleData = () => ({
    myRatings: [
      {
        id: 1,
        course: 'CS101 - Introduction to Programming',
        studentName: 'Anonymous Student',
        rating: 4.5,
        comment: 'Great explanations and helpful examples. The instructor explains complex concepts in a way that is easy to understand and always provides practical examples.',
        date: '2024-01-20'
      },
      {
        id: 2,
        course: 'MATH202 - Calculus II',
        studentName: 'Anonymous Student',
        rating: 3.8,
        comment: 'Challenging but fair assessments. The course material is comprehensive and the assignments help reinforce the concepts learned in class.',
        date: '2024-01-18'
      },
      {
        id: 3,
        course: 'DS301 - Data Structures',
        studentName: 'Anonymous Student',
        rating: 4.7,
        comment: 'Excellent teaching methodology and very supportive. The practical sessions are well-structured and help in understanding complex data structures.',
        date: '2024-01-15'
      },
      {
        id: 4,
        course: 'CS101 - Introduction to Programming',
        studentName: 'Anonymous Student',
        rating: 4.2,
        comment: 'Very engaging lectures and good pace. The instructor is always available to clarify doubts and provides additional resources.',
        date: '2024-01-12'
      }
    ],
    courseAverages: [
      {
        course: 'CS101 - Introduction to Programming',
        averageRating: 4.3,
        totalRatings: 45,
        trend: 'up'
      },
      {
        course: 'MATH202 - Calculus II',
        averageRating: 4.1,
        totalRatings: 38,
        trend: 'stable'
      },
      {
        course: 'DS301 - Data Structures',
        averageRating: 4.6,
        totalRatings: 42,
        trend: 'up'
      }
    ]
  });

  const calculateStats = () => {
    if (!ratings.myRatings || ratings.myRatings.length === 0) {
      return { overallRating: 0, totalRatings: 0, coursesRated: 0 };
    }
    const allRatings = ratings.myRatings.map(r => r.rating);
    const overallRating = (allRatings.reduce((a, b) => a + b, 0) / allRatings.length).toFixed(1);
    const totalRatings = allRatings.length;
    const coursesRated = new Set(ratings.myRatings.map(r => r.course)).size;
    return { overallRating, totalRatings, coursesRated };
  };

  const { overallRating, totalRatings, coursesRated } = calculateStats();

  const filteredRatings = ratings.myRatings?.filter(rating =>
    rating.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rating.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rating.comment.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return '#28a745'; // green for excellent
    if (rating >= 4.0) return '#20c997'; // teal for very good
    if (rating >= 3.5) return '#ffc107'; // yellow for good
    if (rating >= 3.0) return '#fd7e14'; // orange for fair
    return '#f44336'; // red for poor
  };

  const renderStars = (rating) => {
    const fullStars = '★'.repeat(Math.floor(rating));
    const emptyStars = '☆'.repeat(5 - Math.floor(rating));
    return fullStars + emptyStars;
  };

  // Enhanced styles matching your app's theme with larger cards
  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.97)',
    backdropFilter: 'blur(18px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '28px',
    padding: '32px',
    boxShadow: '0 10px 30px rgba(123, 31, 162, 0.08), 0 4px 12px rgba(123, 31, 162, 0.06)',
  };

  const buttonStyle = {
    padding: '14px 28px',
    background: 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '14px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd0 50%, #e1bee7 100%)',
        padding: '40px 25px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #7b1fa2',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }}></div>
          <p style={{ color: '#666', fontSize: '1.1rem' }}>Loading ratings...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd0 50%, #e1bee7 100%)',
      padding: '40px 25px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      {/* Header */}
      <div style={{
        ...cardStyle,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '40px 45px',
        marginBottom: '35px',
        borderRadius: '32px',
      }}>
        <div>
          <h1 style={{ color: '#7b1fa2', margin: 0, fontSize: '2.8rem', fontWeight: '700' }}>
            Student Ratings & Feedback
          </h1>
          <p style={{ color: '#555', margin: '12px 0 0 0', fontSize: '1.2rem' }}>
            View student feedback and ratings for your courses
          </p>
        </div>
      </div>

      {error && (
        <div style={{
          ...cardStyle,
          background: 'rgba(255, 243, 205, 0.9)',
          borderLeft: '4px solid #ffc107',
          marginBottom: '30px'
        }}>
          <p style={{ color: '#856404', margin: 0, fontWeight: '600' }}>{error} - Showing sample data</p>
        </div>
      )}

      {/* Statistics Cards - Larger and Enhanced */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '30px',
        marginBottom: '40px'
      }}>
        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '20px', fontSize: '1.4rem' }}>Overall Rating</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{
              width: '80px',
              height: '80px',
              background: `conic-gradient(${getRatingColor(parseFloat(overallRating))} ${(parseFloat(overallRating) / 5) * 100}%, #e9ecef 0%)`,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                background: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                fontSize: '1.4rem',
                color: '#7b1fa2'
              }}>
                {overallRating}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '1.1rem', color: '#666', marginBottom: '8px' }}>Out of 5.0</div>
              <div style={{ fontSize: '1rem', color: getRatingColor(parseFloat(overallRating)), fontWeight: '600' }}>
                {parseFloat(overallRating) >= 4.5 ? 'Excellent' : 
                 parseFloat(overallRating) >= 4.0 ? 'Very Good' :
                 parseFloat(overallRating) >= 3.5 ? 'Good' : 'Fair'}
              </div>
            </div>
          </div>
        </div>

        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '20px', fontSize: '1.4rem' }}>Total Ratings</h3>
          <p style={{ fontSize: '3.5rem', fontWeight: 'bold', margin: '0 0 15px 0', color: '#7b1fa2' }}>
            {totalRatings}
          </p>
          <p style={{ margin: 0, color: '#666', fontSize: '1.1rem' }}>Student feedback received</p>
        </div>

        <div style={cardStyle}>
          <h3 style={{ color: '#7b1fa2', marginBottom: '20px', fontSize: '1.4rem' }}>Courses Rated</h3>
          <p style={{ fontSize: '3.5rem', fontWeight: 'bold', margin: '0 0 15px 0', color: '#7b1fa2' }}>
            {coursesRated}
          </p>
          <p style={{ margin: 0, color: '#666', fontSize: '1.1rem' }}>Different courses with ratings</p>
        </div>
      </div>

      {/* Enhanced Tabs */}
      <div style={{
        ...cardStyle,
        padding: '20px',
        marginBottom: '30px'
      }}>
        <div style={{ display: 'flex', gap: '15px' }}>
          <button
            onClick={() => setActiveTab('myRatings')}
            style={{
              ...buttonStyle,
              background: activeTab === 'myRatings' ? 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)' : 'rgba(255, 255, 255, 0.9)',
              color: activeTab === 'myRatings' ? 'white' : '#7b1fa2',
              border: activeTab === 'myRatings' ? 'none' : '2px solid #7b1fa2',
              padding: '16px 32px',
              fontSize: '1.1rem'
            }}
          >
            Student Feedback
          </button>
          <button
            onClick={() => setActiveTab('courseAverages')}
            style={{
              ...buttonStyle,
              background: activeTab === 'courseAverages' ? 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)' : 'rgba(255, 255, 255, 0.9)',
              color: activeTab === 'courseAverages' ? 'white' : '#7b1fa2',
              border: activeTab === 'courseAverages' ? 'none' : '2px solid #7b1fa2',
              padding: '16px 32px',
              fontSize: '1.1rem'
            }}
          >
            Course Averages
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div style={cardStyle}>
        {activeTab === 'myRatings' && (
          <div>
            <h3 style={{ color: '#7b1fa2', marginBottom: '30px', fontSize: '1.8rem' }}>
              Student Feedback ({filteredRatings.length})
            </h3>
            
            {filteredRatings.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px', color: '#666' }}>
                <p style={{ fontSize: '1.2rem', marginBottom: '20px' }}>
                  No ratings match your search criteria.
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                {filteredRatings.map(rating => (
                  <div key={rating.id} style={{
                    ...cardStyle,
                    padding: '35px',
                    borderLeft: `6px solid ${getRatingColor(rating.rating)}`,
                    marginBottom: '0'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                      <div style={{ flex: 1 }}>
                        <h4 style={{ margin: '0 0 10px 0', color: '#333', fontSize: '1.3rem', fontWeight: '600' }}>
                          {rating.course}
                        </h4>
                        <div style={{ fontSize: '1.1rem', color: '#666' }}>{rating.studentName}</div>
                      </div>
                      <div style={{
                        color: 'white',
                        padding: '10px 20px',
                        borderRadius: '25px',
                        fontWeight: '600',
                        fontSize: '1.1rem',
                        backgroundColor: getRatingColor(rating.rating),
                        minWidth: '80px',
                        textAlign: 'center'
                      }}>
                        {rating.rating}/5
                      </div>
                    </div>
                    
                    <div style={{ 
                      color: '#ffc107', 
                      fontSize: '1.8rem', 
                      marginBottom: '20px',
                      letterSpacing: '2px'
                    }}>
                      {renderStars(rating.rating)}
                    </div>
                    
                    <p style={{ 
                      color: '#555', 
                      lineHeight: '1.7', 
                      fontSize: '1.1rem',
                      marginBottom: '20px',
                      background: 'rgba(248, 249, 250, 0.8)',
                      padding: '20px',
                      borderRadius: '12px',
                      border: '1px solid rgba(233, 236, 239, 0.6)'
                    }}>
                      "{rating.comment}"
                    </p>
                    
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      fontSize: '1rem', 
                      color: '#888',
                      paddingTop: '15px',
                      borderTop: '1px solid rgba(233, 236, 239, 0.8)'
                    }}>
                      <span>Received on {new Date(rating.date).toLocaleDateString()}</span>
                      <span>{rating.studentName}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'courseAverages' && (
          <div>
            <h3 style={{ color: '#7b1fa2', marginBottom: '30px', fontSize: '1.8rem' }}>
              Course Performance Overview
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {ratings.courseAverages?.map((course, index) => (
                <div key={index} style={{
                  ...cardStyle,
                  padding: '30px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0'
                }}>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: '0 0 8px 0', color: '#333', fontSize: '1.3rem', fontWeight: '600' }}>
                      {course.course}
                    </h4>
                    <p style={{ margin: 0, color: '#666', fontSize: '1.1rem' }}>
                      {course.totalRatings} student ratings
                    </p>
                  </div>
                  
                  <div style={{ textAlign: 'center', minWidth: '120px' }}>
                    <div style={{ marginBottom: '10px' }}>
                      <span style={{ 
                        fontSize: '2rem', 
                        fontWeight: 'bold', 
                        color: getRatingColor(course.averageRating) 
                      }}>
                        {course.averageRating}
                      </span>
                      <span style={{ color: '#666', fontSize: '1.2rem' }}>/5</span>
                    </div>
                    <div style={{ 
                      color: '#ffc107', 
                      fontSize: '1.4rem',
                      letterSpacing: '1px'
                    }}>
                      {renderStars(course.averageRating)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Search and Export Section */}
      <div style={cardStyle}>
        <h4 style={{ color: '#7b1fa2', marginBottom: '20px', fontSize: '1.4rem' }}>Search & Export</h4>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Search in course names, student names, or comments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              flex: 1,
              minWidth: '300px',
              padding: '16px 20px',
              border: '2px solid #e9ecef',
              borderRadius: '14px',
              fontSize: '1.1rem',
              outline: 'none',
              transition: 'all 0.3s ease'
            }}
            onFocus={(e) => e.target.style.borderColor = '#7b1fa2'}
            onBlur={(e) => e.target.style.borderColor = '#e9ecef'}
          />
          <button
            onClick={() => exportRatingsToExcel(filteredRatings)}
            style={{
              ...buttonStyle,
              padding: '16px 32px',
              fontSize: '1.1rem'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            Export to Excel
          </button>
        </div>
      </div>
    </div>
  );
};

export default LecturerRatingPage;