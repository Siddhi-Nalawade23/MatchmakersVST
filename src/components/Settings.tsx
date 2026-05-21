import { useState } from "react";
import type { UserData } from "./types/user";
import { toast } from "react-toastify";
import { Navigate, useNavigate } from "react-router";
import NavbarM from "./NavbarM";



function Settings() {
    const [formData, setFormData] = useState<UserData>({
        Username: '',
        UserEmail: '',

    })
    const navtigate = useNavigate();
    const SaveChange = async () => {
        const token = localStorage.getItem("token");
        const response = await fetch(
            `${import.meta.env.VITE_API_BASE_URL}/Auth/update-profile`,
            {
                method: 'Put',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    Name: formData.Username,
                    Email: formData.UserEmail,
                })
            }
        );
        if (!response.ok) {
            throw new Error('Failed to add single');
        }
        else {
            if (response.ok) {
                const storedUser = localStorage.getItem("user");
                if (storedUser) {
                    const user = JSON.parse(storedUser);
                    user.name = formData.Username;
                    user.email = formData.UserEmail;
                    localStorage.setItem("user", JSON.stringify(user));
                }
                toast.success('Profile Updated successfully!');
                navtigate('/singles');
            }
            const data = await response.json();
            console.log(data);
        };
    }
    return (
        <>
        <NavbarM />
            <div className="adddcard">
                <div className="border">
                    <div className="addsingleT">
                        <h1 style={{
                            background: 'linear-gradient(to right, #7b2ff7, #d946ef)', WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent', fontSize: '36px', fontFamily: 'sans-serif', fontWeight: '800'
                        }}> Profile Settings</h1>
                        <p style={{ marginBottom: '2%' }}>Manage your account and platform preferences</p>
                    </div>

                    <div className="addForm">
                        <form className="addfrom">
                            <div className="inp-div"> <label htmlFor="firstName">Name</label>
                                <input
                                    type="text"
                                    value={formData.Username}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        Username: e.target.value
                                    })}
                                    id="firstName"
                                    name="firstName"
                                    required
                                /></div>
                            {/* <div className="inp-div"> <label htmlFor="phone">Phone:</label>
                            <input
                                type="number"
                                value={formData.Phone}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    Phone: Number(e.target.value)
                                })}
                                id="phone"
                                name="phone"

                            /></div> */}
                            <div className="inp-div"> <label htmlFor="nickname">Email:</label>
                                <input
                                    type="text"
                                    id="nickname"
                                    name="nickname"
                                    value={formData.UserEmail}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        UserEmail: e.target.value
                                    })}
                                /></div>
                        </form>
                        <div className="Bbtn">
                            <button style={{
                                color: 'black',
                                border: 'none', padding: '10px', fontSize: '16px',
                                borderRadius: '10px',
                                cursor: 'pointer',
                                width: '15%',
                                height: '40px',
                                textAlign: 'center',
                                marginRight: '1%',
                            }} onClick={() => {
                                navtigate('/singles')
                            }}>
                                Cancel
                            </button>
                            <button style={{
                                background: 'linear-gradient(to right, #7b2ff7, #d946ef)', color: 'white',
                                border: 'none', padding: '10px', fontSize: '16px',
                                borderRadius: '10px',
                                cursor: 'pointer',
                                width: '15%',
                                height: '40px',
                                textAlign: 'center',
                                marginRight: '1%',
                            }}
                                onClick={SaveChange}>
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>


            </div>
        </>
    );
}
export default Settings;