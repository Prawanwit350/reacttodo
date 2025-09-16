import { useCourseStore } from '../store/courseStore';

export default function CourseList() {
  const { courses, dropCourse } = useCourseStore();

  return (
    <div>
      {courses.map((course) => (
        <div key={course.id} className="course-item">
          <strong>{course.code}</strong>: {course.nameTH} ({course.credit} หน่วยกิต) — เกรด: {course.grade}
          <br />
          อ. {course.teacher}
          <br />
          <button onClick={() => dropCourse(course.id)} style={{ marginTop: '0.5rem' }}>
            ถอนรายวิชานี้
          </button>
        </div>
      ))}
    </div>
  );
}
