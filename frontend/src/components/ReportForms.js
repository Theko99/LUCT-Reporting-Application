import React, { useState, useEffect } from 'react';
import { lecturerAPI } from '../services/api';
import LoadingSpinner from './LoadingSpinner';

const ReportForm = () => {
  const [formData, setFormData] = useState({
    faculty_name: '',
    class_name: '',
    course_name: '',
    course_code: '',
    lecturer_name: '',
    week_of_reporting: '',
    date_of_lecture: '',
    actual_students_present: '',
    total_registered_students: '',
    venue: '',
    scheduled_time: '',
    topic_taught: '',
    learning_outcomes: '',
    lecturer_recommendations: ''
  });

  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Load lecturer's classes when component mounts
  useEffect(() => {
    loadLecturerClasses();
  }, []);

  const loadLecturerClasses = async () => {
    try {
      const result = await lecturerAPI.getClasses();
      if (result.success) {
        setClasses(result.classes);
      } else {
        setMessage({ type: 'error', text: 'Failed to load classes' });
      }
    } catch (error) {
      console.error('Error loading classes:', error);
      setMessage({ type: 'error', text: 'Failed to load classes' });
    }
  };

  const handleClassChange = (e) => {
    const classId = e.target.value;
    setFormData(prev => ({ ...prev, class_id: classId }));
    
    // Find the selected class details
    const selected = classes.find(cls => cls.id === parseInt(classId));
    setSelectedClass(selected);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const result = await lecturerAPI.submitReport(formData);
      
      if (result.success) {
        setMessage({ 
          type: 'success', 
          text: 'Report submitted successfully!' 
        });
        
        // Reset form
        setFormData({
          faculty_name: '',
          class_name: '',
          course_name: '',
          course_code: '',
          lecturer_name: '',
          week_of_reporting: '',
          date_of_lecture: '',
          actual_students_present: '',
          total_registered_students: '',
          venue: '',
          scheduled_time: '',
          topic_taught: '',
          learning_outcomes: '',
          lecturer_recommendations: ''
        });
        setSelectedClass(null);
      }
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.message || 'Failed to submit report. Please try again.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Lecturer Reporting Form</h2>
      
      {message.text && (
        <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-error'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Class Selection */}
        <div className="form-group">
          <label>Select Class *</label>
          <select
            name="class_id"
            value={formData.class_id}
            onChange={handleClassChange}
            required
          >
            <option value="">Choose a class...</option>
            {classes.map(cls => (
              <option key={cls.id} value={cls.id}>
                {cls.class_name} - {cls.course_name} ({cls.course_code})
              </option>
            ))}
          </select>
        </div>

        {/* Basic Information */}
        <div className="form-row">
          <div className="form-group">
            <label>Faculty Name *</label>
            <input
              type="text"
              name="faculty_name"
              value={formData.faculty_name}
              onChange={handleChange}
              placeholder="e.g., Faculty of Information Technology"
              required
            />
          </div>

          <div className="form-group">
            <label>Lecturer Name *</label>
            <input
              type="text"
              name="lecturer_name"
              value={formData.lecturer_name}
              onChange={handleChange}
              placeholder="e.g., Dr. John Smith"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Course Name *</label>
            <input
              type="text"
              name="course_name"
              value={formData.course_name}
              onChange={handleChange}
              placeholder="e.g., Web Application Development"
              required
            />
          </div>

          <div className="form-group">
            <label>Course Code *</label>
            <input
              type="text"
              name="course_code"
              value={formData.course_code}
              onChange={handleChange}
              placeholder="e.g., DIWA2110"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Class Name *</label>
            <input
              type="text"
              name="class_name"
              value={formData.class_name}
              onChange={handleChange}
              placeholder="e.g., DIWA2110-Morning-A"
              required
            />
          </div>

          <div className="form-group">
            <label>Venue *</label>
            <input
              type="text"
              name="venue"
              value={formData.venue}
              onChange={handleChange}
              placeholder="e.g., ICT Lab A"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Scheduled Time *</label>
            <input
              type="time"
              name="scheduled_time"
              value={formData.scheduled_time}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label> Total Registered Students *</label>
            <input
              type="number"
              name="total_registered_students"
              value={formData.total_registered_students}
              onChange={handleChange}
              placeholder="e.g., 45"
              min="1"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label> Week of Reporting *</label>
            <input
              type="number"
              name="week_of_reporting"
              value={formData.week_of_reporting}
              onChange={handleChange}
              placeholder="e.g., 12"
              min="1"
              max="52"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Date of Lecture *</label>
            <input
              type="date"
              name="date_of_lecture"
              value={formData.date_of_lecture}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Actual Students Present *</label>
            <input
              type="number"
              name="actual_students_present"
              value={formData.actual_students_present}
              onChange={handleChange}
              placeholder="e.g., 35"
              min="0"
              max={selectedClass ? selectedClass.total_registered_students : 100}
              required
            />
            {selectedClass && (
              <small style={{color: '#666'}}>
                Max: {selectedClass.total_registered_students} students
              </small>
            )}
          </div>
        </div>

        <div className="form-group">
          <label>Topic Taught *</label>
          <textarea
            rows="3"
            name="topic_taught"
            value={formData.topic_taught}
            onChange={handleChange}
            placeholder="Describe the topic covered in this lecture..."
            required
          />
        </div>

        <div className="form-group">
          <label> Learning Outcomes of the Topic *</label>
          <textarea
            rows="3"
            name="learning_outcomes"
            value={formData.learning_outcomes}
            onChange={handleChange}
            placeholder="List the learning outcomes achieved..."
            required
          />
        </div>

        <div className="form-group">
          <label>Lecturer's Recommendations</label>
          <textarea
            rows="3"
            name="lecturer_recommendations"
            value={formData.lecturer_recommendations}
            onChange={handleChange}
            placeholder="Any recommendations or suggestions..."
          />
        </div>

        <button type="submit" disabled={loading} className="submit-button">
          {loading ? <LoadingSpinner size="small" /> : 'Submit Report'}
        </button>
      </form>

      <style jsx>{`
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          margin-bottom: 15px;
        }
        
        .form-group {
          display: flex;
          flex-direction: column;
        }
        
        .form-group label {
          margin-bottom: 5px;
          font-weight: 600;
          color: #333;
        }
        
        .form-group input,
        .form-group select,
        .form-group textarea {
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 14px;
        }
        
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #3498db;
          box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
        }
        
        .submit-button {
          width: 100%;
          padding: 12px;
          background: #cf79b6ff;
          color: white;
          border: none;
          border-radius: 4px;
          font-size: 16px;
          cursor: pointer;
          transition: background 0.3s;
        }
        
        .submit-button:hover:not(:disabled) {
          background: #2980b9;
        }
        
        .submit-button:disabled {
          background: #c7bdc5ff;
          cursor: not-allowed;
        }
        
        .alert {
          padding: 12px;
          border-radius: 4px;
          margin-bottom: 20px;
        }
        
        .alert-success {
          background: #d4edda;
          color: #155724;
          border: 1px solid #c3e6cb;
        }
        
        .alert-error {
          background: #f8d7da;
          color: #721c24;
          border: 1px solid #f5c6cb;
        }
        
        @media (max-width: 768px) {
          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default ReportForm;