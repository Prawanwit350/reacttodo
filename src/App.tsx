import { useEffect, useState } from 'react';
import './index.css';
import CourseForm from './components/CourseForm';
import CourseList from './components/CourseList';
import CourseDrop from './components/CourseDrop';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>ระบบจัดการรายวิชา</h1>
        <button onClick={toggleTheme}>
          {darkMode ? '🌞 Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>

      <div className="layout" style={{ marginTop: '1.5rem' }}>
        <div className="card">
          <h2>เพิ่มรายวิชา</h2>
          <CourseForm />
        </div>
        <div className="card">
          <h2>รายวิชาที่ลงทะเบียน</h2>
          <CourseList />
          <h2 style={{ marginTop: '2rem' }}>รายวิชาที่ถอน</h2>
          <CourseDrop />
        </div>
      </div>
    </div>
  );
}
