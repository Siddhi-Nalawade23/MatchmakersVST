// src/AuthCallback.tsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { toast } from "react-toastify";

function AuthCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const error = params.get("error");

    if (error || !token) {
      toast.error("Google login failed. Please try again.");
      navigate("/login");
      return;
    }

    try {
      // Save token
      localStorage.setItem("token", token);

      // Decode and save user
      const decoded: any = jwtDecode(token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          id:    decoded.user_id,
          name:  decoded.name,
          email: decoded.email,
          phone: decoded.phone,
          role:  decoded.role,
        })
      );

      toast.success(`Welcome, ${decoded.name}!`);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong.");
      navigate("/login");
    }
  }, []);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <p style={{ fontSize: '18px', color: '#7b2ff7' }}>Signing you in with Google...</p>
    </div>
  );
}

export default AuthCallback;