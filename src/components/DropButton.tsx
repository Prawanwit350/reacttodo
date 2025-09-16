import React from "react";
import { useCourseStore } from "../store/courseStore";

interface DropButtonProps {
  id: string;
}

const DropButton: React.FC<DropButtonProps> = ({ id }) => {
  const dropCourse = useCourseStore((state) => state.dropCourse);

  const handleDrop = () => {
    if (window.confirm("คุณต้องการถอนรายวิชานี้หรือไม่?")) {
      dropCourse(id);
    }
  };

  return (
    <button onClick={handleDrop} title="ถอนรายวิชา">
      ถอน
    </button>
  );
};

export default DropButton;
