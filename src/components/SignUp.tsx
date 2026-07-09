import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function SignUp() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        password: '',
    });

    const register = async () => {
        // Basic validation
        if (!formData.name || !formData.email || !formData.password) {
            toast.error("Name, email and password are required");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_BASE_URL}/create_user`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        name:     formData.name,
                        email:    formData.email,
                        password: formData.password,
                        phone:    formData.phone,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                const errorMsg = data.errors?.join(", ") || data.error || "Registration failed";
                toast.error(errorMsg);
                return;
            }

            toast.success("Account created successfully!");
            navigate("/");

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
                <div className="login-title">Create Account</div>
                <p className="login-subtitle">
                    Join the matchmaker platform today
                </p>

                <label htmlFor="name">Full Name*</label>
                <input
                    className="input-fieldd"
                    id="name"
                    type="text"
                    placeholder="Full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <br />

                <label htmlFor="phone">Phone Number</label>
                <input
                    className="input-fieldd"
                    id="phone"
                    type="tel"
                    placeholder="+91XXXXXXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
                <br />

                <label htmlFor="email">Email Address*</label>
                <input
                    className="input-fieldd"
                    id="email"
                    type="email"
                    placeholder="Email address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                <br />

                <label htmlFor="password">Password*</label>
                <input
                    className="input-fieldd"
                    id="password"
                    type="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    onKeyDown={(e) => e.key === "Enter" && register()}
                />
                <br />

                <button
                    className="login-btn"
                    onClick={register}
                    disabled={loading}
                    style={{ width: '100%', opacity: loading ? 0.7 : 1 }}
                >
                    {loading ? "Creating account..." : "Create Account"}
                </button>

                <p style={{ marginTop: '5%', textAlign: 'center' }}>
                    Already have an account?{" "}
                    <button
                        onClick={() => navigate('/')}
                        style={{
                            color: '#7b2ff7',
                            border: 'none',
                            fontSize: '16px',
                            background: 'white',
                            cursor: 'pointer'
                        }}
                    >
                        Login here
                    </button>
                </p>
                
            </div>
        </div>
    );
}

export default SignUp;