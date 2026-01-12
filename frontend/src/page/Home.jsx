// src/pages/Home.jsx
import { useEffect, useState } from "react";
import axios from "axios";

const Home = () => {
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/").then(res => {
      setMessage(res.data);
    });
  }, []);

  return <h1>{message}</h1>;
};

export default Home;
