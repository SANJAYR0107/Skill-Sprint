import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "../api/axios";
import "../styles/auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState(false); // Show forgot password only after error
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [acceptedPrivacyPolicy, setAcceptedPrivacyPolicy] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!acceptedPrivacyPolicy) {
      alert("Please accept the Privacy Policy to continue.");
      return;
    }

    try {
      const res = await axios.post("/api/auth/login", { email, password });

      if (res.data?.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }
      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
      }

      const userId = res.data?.user?.id;
      if (userId) {
        const profileKey = `userProfile:${userId}`;
        const existingProfile = localStorage.getItem(profileKey);
        const legacyProfile = localStorage.getItem("userProfile");
        const emailProfile = localStorage.getItem(`userProfile:email:${email.toLowerCase()}`);
        if (!existingProfile) {
          let baseProfile = { name: res.data?.user?.name || "", email, phone: "", avatarDataUrl: "" };
          if (legacyProfile) {
            try {
              const parsed = JSON.parse(legacyProfile);
              if (parsed?.email?.toLowerCase() === email.toLowerCase()) {
                baseProfile = parsed;
              }
            } catch {
              // Ignore legacy parse errors.
            }
          }
          if (emailProfile) {
            try {
              baseProfile = JSON.parse(emailProfile);
            } catch {
              // Ignore email profile parse errors.
            }
          }
          localStorage.setItem(profileKey, JSON.stringify(baseProfile));
        }
      }

      setLoginError(false);
      navigate("/dashboard");
    } catch (err) {
      setLoginError(true);
      const status = err.response?.status;
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        (status ? `Login failed (${status})` : "Server not reachable. Check backend URL.");
      console.error("Login error:", err);
      alert(message);
    }
  };

  const handleSendOTP = async (e) => {
    e.preventDefault();
    if (!forgotEmail) {
      alert("Please enter email");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("/api/auth/forgot-password", {
        email: forgotEmail,
      });
      alert(res.data.message || "OTP sent to your email!");
      setOtpSent(true);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!otp || !newPassword) {
      alert("Please enter OTP and new password");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("/api/auth/reset-password", {
        email: forgotEmail,
        otp: otp,
        newPassword: newPassword,
      });
      alert(res.data.message || "Password reset successful!");
      setShowForgotPassword(false);
      setForgotEmail("");
      setOtp("");
      setNewPassword("");
      setOtpSent(false);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  // Forgot Password View
  if (showForgotPassword) {
    return (
      <div className="auth-bg">
        <div className="auth-card auth-card-large">
          <h2>Reset Password</h2>

          {!otpSent ? (
            <form onSubmit={handleSendOTP}>
              <input
                type="email"
                placeholder="Registered Email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                required
              />
              <button type="submit" disabled={loading}>
                {loading ? "Sending..." : "Send OTP"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleResetPassword}>
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength="6"
                required
              />
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
              <button type="submit" disabled={loading}>
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </form>
          )}

          <button
            className="back-btn"
            onClick={() => {
              setShowForgotPassword(false);
              setOtpSent(false);
              setForgotEmail("");
            }}
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  // Main Login View
  return (
    <div className="auth-bg">
      <div className="auth-card auth-card-large">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setLoginError(false);
            }}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setLoginError(false);
            }}
            required
          />

          <label className="privacy-consent">
            <input
              type="checkbox"
              checked={acceptedPrivacyPolicy}
              onChange={(e) => setAcceptedPrivacyPolicy(e.target.checked)}
            />
            <span>
              I agree to the <Link to="/privacy-policy">Privacy Policy</Link>
            </span>
          </label>

          <button type="submit" disabled={!acceptedPrivacyPolicy}>
            Login
          </button>
        </form>

        {/* Show Forgot Password only after wrong password */}
        {loginError && (
          <button
            className="link-btn forgot-btn"
            onClick={() => setShowForgotPassword(true)}
          >
            Forgot Password?
          </button>
        )}

        {/* Links */}
        <div className="auth-links">
          <p>
            New here? <Link to="/register">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}




