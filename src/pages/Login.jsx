import { useEffect, useState } from "react";
import "../index.css";
import { useNavigate } from "react-router-dom";

export default function Login({ credentials }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/courses");
      return;
    }
  }, [navigate]);

  const login = async () => {
    // const res = await fetch("http://localhost:5000/api/auth/login", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ email, password }),
    // });
    // const data = await res.json();

    credentials.forEach((credential) => {
      if (credential.email === email && credential.password === password) {
        window.localStorage.setItem("token", "dummy-token");
        window.location.href = "/courses";
      } else {
        alert("Invalid credentials");
      }
    });
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={login}>Login</button>
    </div>
  );
}
