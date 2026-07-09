import { useState } from "react";
import "./style.css";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { toast } from "react-toastify";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error("Email and password are required");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Login failed");
        return;
      }

      // Save token
      localStorage.setItem("token", data.token);

      // Decode token and save user info
      const decodedToken: any = jwtDecode(data.token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: decodedToken.user_id,
          name: decodedToken.name,
          email: decodedToken.email,
          phone: decodedToken.phone,
          role: decodedToken.role,
        })
      );

      toast.success("Login successful!");
      navigate("/dashboard");

    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Welcome Back</h1>
        <p className="login-subtitle">Login to continue</p>

        <div className="login-form">
          <input
            className="input-field"
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="input-field"
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          />

          <button
            className="login-btn"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
          {/* Add this below the Login button */}
          <div style={{ textAlign: 'center', margin: '15px 0', color: '#aaa' }}>
            — or —
          </div>

          <button
            onClick={() => {
              window.location.href = `${import.meta.env.VITE_API_BASE_URL}/users/auth/google_oauth2`;
            }}
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
              style={{ width: '20px', height: '20px' }}
            />
            Continue with Google
          </button>
        </div>

        <p style={{ marginTop: "5%", textAlign: "center" }}>
          Don't have an account?{" "}
          <button
            onClick={() => navigate("/signup")}
            style={{
              color: "#7b2ff7",
              border: "none",
              fontSize: "19px",
              background: "white",
              cursor: "pointer",
            }}
          >
            Create one here
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;