// Simple CSV export function (no external dependencies)
export const exportToExcel = (data, filename = 'report') => {
  if (!data || data.length === 0) {
    alert('No data to export');
    return;
  }

  // Get headers from first object
  const headers = Object.keys(data[0]);

  // Create CSV content
  const csvContent = [
    headers.join(','),
    ...data.map(row =>
      headers.map(header => {
        const value = row[header] || '';
        // Escape quotes and wrap in quotes if contains comma or quote
        if (value.toString().includes(',') || value.toString().includes('"')) {
          return `"${value.toString().replace(/"/g, '""')}"`;
        }
        return value;
      }).join(',')
    )
  ].join('\n');

  // Create and download file
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Specific export functions for different data types
export const exportReportsToExcel = (reports) => {
  const excelData = reports.map(report => ({
    'Course Code': report.course_code,
    'Course Name': report.course_name,
    'Class Name': report.class_name,
    'Week': report.week_of_reporting,
    'Date': new Date(report.date_of_lecture).toLocaleDateString(),
    'Students Present': report.actual_students_present,
    'Total Students': report.total_registered_students,
    'Attendance Rate': `${Math.round(report.attendance_percentage)}%`,
    'Topic Taught': report.topic_taught,
    'Learning Outcomes': report.learning_outcomes,
    'Recommendations': report.lecturer_recommendations || 'N/A',
    'Venue': report.venue,
    'Scheduled Time': report.scheduled_time
  }));
  
  exportToExcel(excelData, 'lecture_reports');
};

export const exportRatingsToExcel = (ratings) => {
  const excelData = ratings.map(rating => ({
    'Course': rating.course,
    'Student': rating.studentName,
    'Rating': rating.rating,
    'Comment': rating.comment,
    'Date': rating.date
  }));

  exportToExcel(excelData, 'student_ratings');
};

export const exportMonitoringToExcel = (classes) => {
  const excelData = classes.map(cls => ({
    'Course': cls.course,
    'Course Code': cls.course_code,
    'Week': cls.week,
    'Topic': cls.topic,
    'Students Present': cls.students,
    'Total Students': cls.total_students,
    'Attendance Rate': `${cls.attendance_rate}%`,
    'Date': cls.date,
    'Status': cls.status
  }));
  
  exportToExcel(excelData, 'monitoring_data');
};