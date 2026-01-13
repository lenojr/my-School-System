import { useEffect, useState } from "react";
import API from "../services/api";

interface Student {
  _id: string;
  fullName: string;
}

const Students = () => {
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    API.get("/students").then((res) => setStudents(res.data));
  }, []);

  return (
    <div>
      <h2>Students</h2>
      <ul>
        {students.map((s) => (
          <li key={s._id}>{s.fullName}</li>
        ))}
      </ul>
    </div>
  );
};

export default Students;
