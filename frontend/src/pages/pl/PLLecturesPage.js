import React, { useState } from "react";

function PLLecturesPage() {
  const [schedule, setSchedule] = useState([
    { id: 1, course: "CS101", topic: "Introduction to Programming", lecturer: "Dr. Smith", date: "2024-01-15", time: "09:00-11:00", room: "A101" },
    { id: 2, course: "MATH201", topic: "Linear Algebra", lecturer: "Prof. Johnson", date: "2024-01-15", time: "11:00-13:00", room: "B205" },
    { id: 3, course: "PHY301", topic: "Quantum Mechanics", lecturer: "Dr. Williams", date: "2024-01-16", time: "14:00-16:00", room: "C304" }
  ]);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fff3e0 0%, #ffe0b2 50%, #ffcc80 100%)',
      padding: '20px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '20px', color: '#ef6c00' }}>Lecture Scheduling</h2>
        
        {/* Quick Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '30px'
        }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '12px',
            padding: '20px',
            textAlign: 'center'
          }}>
            <h3 style={{ color: '#ef6c00', margin: '0 0 10px 0' }}>Scheduled Lectures</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff9800', margin: 0 }}>24</p>
          </div>
          <div style={{
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '12px',
            padding: '20px',
            textAlign: 'center'
          }}>
            <h3 style={{ color: '#ef6c00', margin: '0 0 10px 0' }}>This Week</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff9800', margin: 0 }}>8</p>
          </div>
          <div style={{
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '12px',
            padding: '20px',
            textAlign: 'center'
          }}>
            <h3 style={{ color: '#ef6c00', margin: '0 0 10px 0' }}>Available Rooms</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff9800', margin: 0 }}>12</p>
          </div>
        </div>

        {/* Schedule Table */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '16px',
          padding: '30px',
          boxShadow: '0 8px 25px rgba(239, 108, 0, 0.1)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ color: '#ef6c00', margin: 0 }}>Lecture Schedule</h3>
            <div>
              <button style={{
                padding: '10px 20px',
                background: '#ff9800',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                marginRight: '10px'
              }}>
                Add Schedule
              </button>
              <button style={{
                padding: '10px 20px',
                background: '#ffb74d',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }}>
                Generate Timetable
              </button>
            </div>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #ffe0b2' }}>
                <th style={{ padding: '12px', textAlign: 'left', color: '#ef6c00' }}>Course</th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#ef6c00' }}>Topic</th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#ef6c00' }}>Lecturer</th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#ef6c00' }}>Date</th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#ef6c00' }}>Time</th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#ef6c00' }}>Room</th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#ef6c00' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((lecture) => (
                <tr key={lecture.id} style={{ borderBottom: '1px solid #fff3e0' }}>
                  <td style={{ padding: '12px', fontWeight: 'bold' }}>{lecture.course}</td>
                  <td style={{ padding: '12px' }}>{lecture.topic}</td>
                  <td style={{ padding: '12px' }}>{lecture.lecturer}</td>
                  <td style={{ padding: '12px' }}>{lecture.date}</td>
                  <td style={{ padding: '12px' }}>{lecture.time}</td>
                  <td style={{ padding: '12px' }}>{lecture.room}</td>
                  <td style={{ padding: '12px' }}>
                    <button style={{
                      padding: '6px 12px',
                      background: '#ff9800',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      marginRight: '8px',
                      fontSize: '12px'
                    }}>
                      Reschedule
                    </button>
                    <button style={{
                      padding: '6px 12px',
                      background: '#f44336',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}>
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default PLLecturesPage;