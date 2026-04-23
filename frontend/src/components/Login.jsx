import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await API.post("/login", { email, password });

      // Save token
      localStorage.setItem("token", res.data.token);

      alert("Login Successful");

      // Redirect to dashboard
      navigate("/dashboard");

    } catch (err) {
      console.log(err);
      alert(err.response?.data?.msg || "Login Failed");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>Login</button>

      <br /><br />

      {/* Go to Register */}
      <button onClick={() => navigate("/register")}>
        New User? Register Here
      </button>
    </div>
  );
};

export default Login;