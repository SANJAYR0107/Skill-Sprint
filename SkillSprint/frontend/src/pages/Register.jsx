import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../api/axios";
import "../styles/auth.css";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [avatarDataUrl, setAvatarDataUrl] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      const res = await axios.post("/api/auth/register", {
        name,
        email,
        password,
        phone,
        avatarDataUrl,
      });

      if (res.data?.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }
      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
      }
      const emailKey = `userProfile:email:${email.toLowerCase()}`;
      localStorage.setItem(
        emailKey,
        JSON.stringify({ name, email, phone, avatarDataUrl })
      );
      alert("Registered successfully");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  const handleAvatar = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setAvatarDataUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <h2>Register</h2>
        <input placeholder="Full Name" onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="Phone" onChange={(e) => setPhone(e.target.value)} />
        <input type="file" accept="image/*" onChange={(e) => handleAvatar(e.target.files?.[0])} />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <button onClick={handleRegister}>Register</button>
        <p style={{ marginTop: 12, fontSize: "0.9rem" }}>
          By registering, you agree to our <Link to="/privacy-policy">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
}


