import "../styles/Login.css";
import { useState } from "react";
import axios from "axios";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [image, setImage] = useState(null);
  const [msg, setMsg] = useState("");
  const [remaining, setRemaining] = useState(null);

  const submit = async (e) => {
    e.preventDefault();

    // Form data for file upload
    const form = new FormData();
    form.append("email", email);
    form.append("password", password);
    if (image) form.append("user_image", image);

    try {
      const res = await axios.post("http://localhost:5000/api/login", form);

      // Handle backend response
      if (res.data.status === "SUCCESS") {
        setMsg("✅ Login Successful");
        setRemaining(null);
      } else if (res.data.status === "FAILED") {
        setMsg("⚠ Invalid password");
        setRemaining(res.data.remaining_attempts);
      } else if (res.data.status === "LOCKED") {
        setMsg("❌ Account locked due to multiple failed attempts");
        setRemaining(0);
      }
    } catch (err) {
      setMsg("⚠ Server Error. Try again later");
      setRemaining(null);
    }
  };

  return (
    <div className="login-container">
      <form className="card" onSubmit={submit}>
        <h2>Exam Portal Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength="6"
          required
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button type="submit">Login</button>

        {msg && <p className="msg">{msg}</p>}
        {remaining !== null && (
          <p className="warn">Remaining Attempts: {remaining}</p>
        )}
      </form>
    </div>
  );
}
