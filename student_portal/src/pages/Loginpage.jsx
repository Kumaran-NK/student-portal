import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Loginpage({ setUserRole }) {

  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {

    if (role === "admin") {
      setUserRole("admin");
      navigate("/admin");
    }

    else if (role === "student") {
      setUserRole("student");
      navigate("/dashboard");
    }

    else {
      alert("Select role");
    }
  };

  return (
    <div>

      <h1>Login Page</h1>

      <select onChange={(e) => setRole(e.target.value)}>
        <option value="">Select Role</option>
        <option value="admin">Admin</option>
        <option value="student">Student</option>
      </select>

      <br /><br />

      <button onClick={handleLogin}>Login</button>

    </div>
  );
}

export default Loginpage;