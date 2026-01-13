import { useEffect, useState } from "react";
import API from "../services/api";

interface Class {
  _id: string;
  className: string;
}

const Classes = () => {
  const [classes, setClasses] = useState<Class[]>([]);

  useEffect(() => {
    API.get("/classes").then((res) => setClasses(res.data));
  }, []);

  return (
    <div>
      <h2>Classes</h2>
      <ul>
        {classes.map((c) => (
          <li key={c._id}>{c.className}</li>
        ))}
      </ul>
    </div>
  );
};

export default Classes;
