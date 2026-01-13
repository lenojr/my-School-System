import { useEffect, useState } from "react";
import API from "../services/api";

interface Teacher {
  _id: string;
  fullName: string;
}

const Teachers = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);

  useEffect(() => {
    API.get("/teachers").then((res) => setTeachers(res.data));
  }, []);

  return (
    <div>
      <h2>Teachers</h2>
      <ul>
        {teachers.map((t) => (
          <li key={t._id}>{t.fullName}</li>
        ))}
      </ul>
    </div>
  );
};

export default Teachers;
