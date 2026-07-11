import { useState } from "react";

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleLogin = async () => {
    try {
      const raw = {
        email,
        password,
      };

      const response = await fetch(
        "https://mywoods-backend-r8k3.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(raw),
        }
      );

      if (!response.ok) {
        throw new Error("Login Failed");
      }

      const result = await response.json();

      localStorage.setItem("token", result.token);

      window.location.reload();
    } catch (error) {
      alert("Invalid Email or Password");
      console.log(error);
    }
  };

  const handleRegister = async () => {
    try {
      const raw = {
        name,
        email,
        password,
      };

      const response = await fetch(
        "https://mywoods-backend-r8k3.onrender.com/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(raw),
        }
      );

      if (!response.ok) {
        throw new Error("Registration Failed");
      }

      alert("Registration successful! Please login.");
      setIsRegister(false);
      setName("");
      setEmail("");
      setPassword("");
    } catch (error) {
      alert("Registration failed. Try again.");
      console.log(error);
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>🌳 MyWoods</h1>

        <p>{isRegister ? "Create an Account" : "Welcome Back"}</p>

        {isRegister && (
          <div className="input-group">
            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        )}

        <div className="input-group">
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button onClick={isRegister ? handleRegister : handleLogin}>
          {isRegister ? "Register" : "Login"}
        </button>

        <p
          style={{ marginTop: "18px", textAlign: "center", cursor: "pointer", color: "#6F4E37" }}
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister
            ? "Already have an account? Login"
            : "New here? Register"}
        </p>

      </div>

    </div>
  );
};

export default Login;