import { useState } from 'react';
import { useCourseStore } from '../store/courseStore';

export default function CourseForm() {
  const addCourse = useCourseStore((s) => s.addCourse);
  const [form, setForm] = useState({
    code: '',
    nameTH: '',
    nameEN: '',
    credit: '',
    teacher: '',
    grade: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCourse({
      ...form,
      credit: parseInt(form.credit),
      id: Date.now().toString(),
    });
    setForm({
      code: '',
      nameTH: '',
      nameEN: '',
      credit: '',
      teacher: '',
      grade: '',
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="code" placeholder="รหัสวิชา" value={form.code} onChange={handleChange} required />
      <input name="nameTH" placeholder="ชื่อวิชา (ไทย)" value={form.nameTH} onChange={handleChange} required />
      <input name="nameEN" placeholder="ชื่อวิชา (อังกฤษ)" value={form.nameEN} onChange={handleChange} required />
      <input name="credit" type="number" placeholder="หน่วยกิต" value={form.credit} onChange={handleChange} required />
      <input name="teacher" placeholder="ชื่ออาจารย์ผู้สอน" value={form.teacher} onChange={handleChange} required />
      <select name="grade" value={form.grade} onChange={handleChange} required>
        <option value="">เลือกเกรด</option>
        <option value="A">A</option>
        <option value="B+">B+</option>
        <option value="B">B</option>
        <option value="C+">C+</option>
        <option value="C">C</option>
        <option value="D+">D+</option>
        <option value="D">D</option>
        <option value="F">F</option>
      </select>
      <button type="submit">เพิ่มวิชา</button>
    </form>
  );
}
