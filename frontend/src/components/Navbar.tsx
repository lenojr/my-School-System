import { Link } from "react-router-dom";

const Navbar = () => {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <nav>
      <Link to="/">Dashboard</Link> | 
      <Link to="/students">Students</Link> | 
      <Link to="/teachers">Teachers</Link> | 
      <Link to="/classes">Classes</Link> | 
      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
};

export default Navbar;
