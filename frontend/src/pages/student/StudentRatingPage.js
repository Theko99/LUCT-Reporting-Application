import React, { useState } from 'react';

function StudentRatingPage() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sample courses data
  const courses = [
    { id: 1, name: "CS101 - Introduction to Programming", lecturer: "Mr Mofolo" },
    { id: 2, name: "MATH202 - Calculus II", lecturer: "Ms. Mathe" },
    { id: 3, name: "GS101 - General Studies", lecturer: "Ms Ebisoh" }
  ];

  const handleRating = (value) => {
    setRating(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedCourse || rating === 0) {
      alert('Please select a course and provide a rating.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      
      // Reset form after successful submission
      setTimeout(() => {
        setRating(0);
        setSelectedCourse('');
        setComment('');
        setSubmitted(false);
      }, 3000);
    }, 1500);
  };

  const getRatingText = (rating) => {
    const ratings = {
      1: 'Poor',
      2: 'Fair',
      3: 'Good',
      4: 'Very Good',
      5: 'Excellent'
    };
    return ratings[rating] || 'Select Rating';
  };

  return (
    <div>
      {/* Header */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        borderRadius: '32px',
        padding: '30px',
        boxShadow: `
          0 25px 50px rgba(156, 39, 176, 0.1),
          0 15px 35px rgba(156, 39, 176, 0.08),
          inset 0 1px 0 rgba(255, 255, 255, 0.6)
        `,
        marginBottom: '25px'
      }}>
        <h2 style={{ 
          color: '#7b1fa2', 
          margin: '0 0 10px 0',
          fontSize: '2.2rem',
          fontWeight: '700'
        }}>Course & Lecture Rating</h2>
        <p style={{ 
          margin: 0, 
          color: '#666',
          fontSize: '1.1rem',
          opacity: 0.9
        }}>Share your feedback to help improve teaching quality</p>
      </div>

      {/* Rating Form */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        borderRadius: '32px',
        padding: '40px',
        boxShadow: `
          0 25px 50px rgba(156, 39, 176, 0.1),
          0 15px 35px rgba(156, 39, 176, 0.08),
          inset 0 1px 0 rgba(255, 255, 255, 0.6)
        `,
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        {submitted ? (
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <div style={{ 
              fontSize: '4rem', 
              marginBottom: '20px',
              color: '#28a745'
            }}>✅</div>
            <h3 style={{ 
              color: '#28a745', 
              marginBottom: '15px',
              fontSize: '1.5rem'
            }}>Thank You!</h3>
            <p style={{ 
              color: '#666', 
              fontSize: '1.1rem',
              lineHeight: '1.6'
            }}>
              Your feedback has been submitted successfully. 
              Your input helps improve the learning experience for everyone.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Course Selection */}
            <div style={{ marginBottom: '30px' }}>
              <label style={{
                display: 'block',
                marginBottom: '12px',
                fontWeight: '600',
                color: '#7b1fa2',
                fontSize: '1.1rem'
              }}>
                Select Course *
              </label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '15px 20px',
                  border: '2px solid #e9ecef',
                  borderRadius: '15px',
                  fontSize: '16px',
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  transition: 'border-color 0.3s ease'
                }}
              >
                <option value="">Choose a course...</option>
                {courses.map(course => (
                  <option key={course.id} value={course.id}>
                    {course.name} - {course.lecturer}
                  </option>
                ))}
              </select>
            </div>

            {/* Star Rating */}
            <div style={{ marginBottom: '30px' }}>
              <label style={{
                display: 'block',
                marginBottom: '15px',
                fontWeight: '600',
                color: '#7b1fa2',
                fontSize: '1.1rem'
              }}>
                Rate Your Experience *
              </label>
              
              <div style={{ 
                textAlign: 'center',
                marginBottom: '15px'
              }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'center',
                  gap: '8px',
                  marginBottom: '15px'
                }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      style={{
                        background: 'none',
                        border: 'none',
                        fontSize: '3.5rem',
                        cursor: 'pointer',
                        transition: 'transform 0.2s ease',
                        color: (hoverRating || rating) >= star ? '#ffc107' : '#e0e0e0',
                        transform: (hoverRating || rating) >= star ? 'scale(1.1)' : 'scale(1)'
                      }}
                      onClick={() => handleRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      aria-label={`Rate ${star} stars`}
                    >
                      ★
                    </button>
                  ))}
                </div>
                
                <div style={{
                  fontSize: '1.3rem',
                  fontWeight: '600',
                  color: rating ? '#7b1fa2' : '#999',
                  minHeight: '30px'
                }}>
                  {getRatingText(rating)}
                </div>
              </div>
            </div>

            {/* Comment Section */}
            <div style={{ marginBottom: '35px' }}>
              <label style={{
                display: 'block',
                marginBottom: '12px',
                fontWeight: '600',
                color: '#7b1fa2',
                fontSize: '1.1rem'
              }}>
                Additional Comments (Optional)
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your thoughts about the course, teaching style, or suggestions for improvement..."
                rows="4"
                style={{
                  width: '100%',
                  padding: '15px 20px',
                  border: '2px solid #e9ecef',
                  borderRadius: '15px',
                  fontSize: '16px',
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  resize: 'vertical',
                  transition: 'border-color 0.3s ease',
                  fontFamily: 'inherit'
                }}
              />
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={isSubmitting}
              style={{
                width: '100%',
                padding: '18px 30px',
                background: isSubmitting 
                  ? '#6c757d' 
                  : 'linear-gradient(135deg, #ab47bc 0%, #7b1fa2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '15px',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                fontSize: '1.1rem',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                opacity: isSubmitting ? 0.7 : 1
              }}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Submitting...
                </>
              ) : (
                'Submit Rating'
              )}
            </button>

            {/* Form Requirements */}
            <div style={{
              marginTop: '20px',
              padding: '15px',
              background: 'rgba(248, 249, 250, 0.8)',
              borderRadius: '10px',
              border: '1px solid rgba(233, 236, 239, 0.8)'
            }}>
              <p style={{ 
                margin: 0, 
                color: '#666',
                fontSize: '14px',
                textAlign: 'center'
              }}>
                <strong>Note:</strong> All ratings are anonymous and help improve course quality.
              </p>
            </div>
          </form>
        )}
      </div>

      {/* Rating Guidelines */}
      {!submitted && (
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '20px',
          padding: '25px',
          boxShadow: `
            0 15px 35px rgba(156, 39, 176, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.6)
          `,
          marginTop: '25px',
          maxWidth: '600px',
          margin: '25px auto 0'
        }}>
          <h4 style={{ 
            color: '#7b1fa2', 
            marginBottom: '15px',
            textAlign: 'center'
          }}>
            Rating Guidelines
          </h4>
          <div style={{
            display: 'grid',
            gap: '10px',
            fontSize: '14px',
            color: '#666'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: '#ffc107', fontSize: '1.2rem' }}>★</span>
              <span><strong>1 Star:</strong> Needs significant improvement</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: '#ffc107', fontSize: '1.2rem' }}>★★</span>
              <span><strong>2 Stars:</strong> Below expectations</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: '#ffc107', fontSize: '1.2rem' }}>★★★</span>
              <span><strong>3 Stars:</strong> Meets expectations</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: '#ffc107', fontSize: '1.2rem' }}>★★★★</span>
              <span><strong>4 Stars:</strong> Exceeds expectations</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: '#ffc107', fontSize: '1.2rem' }}>★★★★★</span>
              <span><strong>5 Stars:</strong> Outstanding experience</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentRatingPage;