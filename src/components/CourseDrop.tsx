import { useCourseStore } from '../store/courseStore';

export default function CourseDrop() {
  const dropped = useCourseStore((s) => s.droppedCourses);

  return (
    <div>
      {dropped.length === 0 && <p>ยังไม่มีรายวิชาที่ถอน</p>}
      {dropped.map((course) => (
        <div key={course.id} className="course-item">
          <strong>{course.code}</strong>: {course.nameTH} — หน่วยกิต: {course.credit}
        </div>
      ))}
    </div>
  );
}
