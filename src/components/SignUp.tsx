
import { useState } from "react";
import type { UserData } from "./types/userData";
import { toast } from "react-toastify";
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function SignUp() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState<UserData>({
        name: '',
        phone: '',
        email: '',
    });
    const register = async () => {
        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_BASE_URL}/Auth/register`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        name: formData.name,
                        Phone: formData.phone,
                        Email: formData.email
                    }),
                }
            );
            if (!response.ok) {
                throw new Error("Registration Failed");
            } else {
                toast.success('User Register sucessfully')
                navigate('/')
            }

            const data = await response.json();
            console.log(data);

        } catch (error) {
            console.error(error);
        }
    };
    return (
        <>
            <div className="login-container">
                <div className="login-card">
                    <div className="login-title">
                        Create Account
                    </div>
                    <p className="login-subtitle">
                        Join the matchmaker platform today
                    </p>
                    <label htmlFor="Full name">Full name </label>
                    <input
                        className="input-fieldd"
                        type="text"
                        onChange={(e) => setFormData({
                            ...formData, name: e.target.value
                        })}
                        placeholder="Full name"
                    />
                    <br />
                    <label htmlFor="Phone Numer">Phone Numer</label>
                    <input
                        className="input-fieldd"
                        type="phone"
                        onChange={(e) => setFormData({
                            ...formData, phone: e.target.value
                        })}
                        placeholder="Phone Numer"
                    />
                    <br />
                    <label htmlFor="Email address">Email address</label>
                    <input
                        className="input-fieldd"
                        type="Email"
                        onChange={(e) => setFormData({
                            ...formData, email: e.target.value
                        })}
                        placeholder="Email address"
                    />
                    <button
                        className="login-btn" onClick={register} style={{ width: '100%' }}>
                        create account
                    </button>
                </div>
            </div>
        </>
    )
}
export default SignUp;