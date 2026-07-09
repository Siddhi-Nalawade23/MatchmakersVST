import { useState } from "react";
import { toast } from 'react-toastify';
import { useNavigate } from "react-router";
import NavbarM from "./NavbarM";

function Addsingle() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        gender: '',
        age: '',
        email: '',
    });

    const addSingle = async () => {
        // Basic validation
        if (!formData.firstName || !formData.lastName || !formData.gender || !formData.age) {
            toast.error("First name, last name, gender and age are required");
            return;
        }

        setLoading(true);
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            // Extract user_id from stored user in localStorage
            const user = JSON.parse(localStorage.getItem("user") || "{}");

            const response = await fetch(
                `${import.meta.env.VITE_API_BASE_URL}/create_singles`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        first_name:  formData.firstName,   // ← snake_case for Rails
                        last_name:   formData.lastName,
                        phone:       formData.phone,
                        gender:      formData.gender,
                        age:         Number(formData.age),
                        email:       formData.email,
                        user_id:     user.id,              // ← attach to current user
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                const errorMsg = data.errors?.join(", ") || "Failed to add single";
                toast.error(errorMsg);
                return;
            }

            toast.success('Single added successfully!');
            navigate('/singles');

        } catch (error) {
            console.error(error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <NavbarM />
            <div className="addcard">
                <div className="border">
                    <div className="addsingleT">
                        <h1 style={{
                            background: 'linear-gradient(to right, #7b2ff7, #d946ef)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            fontSize: '36px',
                            fontFamily: 'sans-serif',
                            fontWeight: '800'
                        }}>
                            Add New Single
                        </h1>
                        <p style={{ marginBottom: '2%' }}>Add a new single to the directory</p>
                    </div>

                    <div className="addForm">
                        <form className="addfrom" onSubmit={(e) => e.preventDefault()}>

                            <div className="inp-div">
                                <label htmlFor="firstName">First Name*</label>
                                <input
                                    type="text"
                                    id="firstName"
                                    value={formData.firstName}
                                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="inp-div">
                                <label htmlFor="lastName">Last Name*</label>
                                <input
                                    type="text"
                                    id="lastName"
                                    value={formData.lastName}
                                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="inp-div">
                                <label htmlFor="phone">Phone</label>
                                <input
                                    type="number"
                                    id="phone"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>

                            <div className="inp-div">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>

                            <div className="inp-div">
                                <label htmlFor="gender" style={{ marginRight: '2%' }}>Gender*</label>
                                <select
                                    id="gender"
                                    value={formData.gender}
                                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                                    required
                                    style={{ fontSize: '13px' }}
                                >
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                </select>
                            </div>

                            <div className="inp-div">
                                <label htmlFor="age">Age*</label>
                                <input
                                    type="number"
                                    id="age"
                                    value={formData.age}
                                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                    required
                                />
                            </div>

                        </form>

                        <div className="Bbtn">
                            <button
                                style={{
                                    color: 'black', border: 'none', padding: '10px',
                                    fontSize: '16px', borderRadius: '10px', cursor: 'pointer',
                                    width: '15%', height: '40px', textAlign: 'center', marginRight: '1%',
                                }}
                                onClick={() => navigate('/singles')}
                            >
                                Cancel
                            </button>

                            <button
                                style={{
                                    background: 'linear-gradient(to right, #7b2ff7, #d946ef)',
                                    color: 'white', border: 'none', padding: '10px',
                                    fontSize: '16px', borderRadius: '10px', cursor: 'pointer',
                                    width: '15%', height: '40px', textAlign: 'center', marginRight: '1%',
                                    opacity: loading ? 0.7 : 1,
                                }}
                                onClick={addSingle}
                                disabled={loading}
                            >
                                {loading ? "Adding..." : "Add Single"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Addsingle;