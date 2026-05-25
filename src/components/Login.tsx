import { useState } from "react";
import "./style.css";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { toast } from "react-toastify";

function Login() {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] =
    useState("");
  const [otp, setOtp] = useState("");
  const [showOtpField, setShowOtpField] = useState(false);
  const sendOtp = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/Auth/send-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            phone: phoneNumber,
          }),
        }
      );
      if (!response.ok) {
        throw new Error("Failed to send OTP");
      }
      const data = await response.json();
      console.log(data);
      setShowOtpField(true);
      // alert("OTP Sent Successfully");
      toast.success("OTP Sent Successfully");
    } catch (error) {
      console.error(error);
    }
  };
  const login = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/Auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            phoneNumber,
            otp,
          }),
        }
      );
      if (!response.ok) {
        throw new Error("Login Failed");
      }
      const data = await response.json();

      console.log(data);

      localStorage.setItem(
        "token",
        data.access_token
      );

      localStorage.setItem(
        "refresh_token",
        data.refresh_token
      );

      const decodedToken: any = jwtDecode(
        data.access_token
      );
      console.log(decodedToken);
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
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">
          Welcome Back
        </h1>
        <p className="login-subtitle">
          Login to continue
        </p>
        <div className="login-form">
          <input
            className="input-field"
            type="text"
            placeholder="Enter Phone Number"
            value={phoneNumber}
            onChange={(e) =>
              setPhoneNumber(e.target.value)
            }
          />
          {!showOtpField ? (
            <button
              className="login-btn"
              onClick={sendOtp}
            >
              Send OTP
            </button>

          ) : (
            <>
              <input
                className="input-field"
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value)
                }
              />
              <button
                className="login-btn"
                onClick={login}
              >
                Login
              </button>
            </>
          )}
        </div>
        <p style={{ marginTop: '5%', textAlign: 'center' }}>Don't have an account? <button
          onClick={() => navigate('/signup')}
          style={{
            color: '#7b2ff7',
            border: 'none',
            fontSize: '19px',
            background: 'white',
            cursor: 'pointer'

          }}>Create one here </button></p>
      </div>
    </div>
  );
}

export default Login;