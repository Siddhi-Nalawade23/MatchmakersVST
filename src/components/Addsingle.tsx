import { useState } from "react";
import type { AddSingleData } from "./types/singles";
import { toast } from 'react-toastify';
import { Navigate, useNavigate } from "react-router";
import NavbarM from "./NavbarM";

function Addsingle() {
    const navtigate = useNavigate();
    const [formData, setFormData] = useState<AddSingleData>({
        firstName: '',
        lastName: '',
        phone: '',
        gender: '',
        age: '',
        nickname: '',
        formData: {
            Age: '',
            Gender: ''
        }
    });
    const addSingle = async () => {
        const token = localStorage.getItem("token");
        const response = await fetch(
            `${import.meta.env.VITE_API_BASE_URL}/Single/Create?forceCreate=false`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    phone: formData.phone,
                    gender: formData.gender,
                    age: Number(formData.age),
                    nickname: formData.nickname,
                    formData: {
                        Age: formData.age,
                        Gender: formData.gender
                    }
                })
            }
        );
        if (!response.ok) {
            throw new Error('Failed to add single');
        }
        else {
            toast.success('Single added successfully!');
            navtigate('/singles');
        }
        const data = await response.json();
        console.log(data);
    };
    return (
        <>
            <NavbarM />
            <div className="addcard">
                <div className="border">
                    <div className="addsingleT">
                        <h1 style={{
                            background: 'linear-gradient(to right, #7b2ff7, #d946ef)', WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent', fontSize: '36px', fontFamily: 'sans-serif', fontWeight: '800'
                        }}> Add New Single</h1>
                        <p style={{ marginBottom: '2%' }}>Add a new single to the directory</p>
                    </div>
                    <div className="addForm">
                        <form className="addfrom">
                            <div className="inp-div"> <label htmlFor="firstName">First Name*</label>
                                <input
                                    type="text"
                                    value={formData.firstName}

                                    onChange={(e) => setFormData({
                                        ...formData,
                                        firstName: e.target.value
                                    })}
                                    id="firstName"
                                    name="firstName"
                                    required
                                /></div>
                            <div className="inp-div"><label htmlFor="lastName">Last Name*</label>
                                <input
                                    type="text"
                                    value={formData.lastName}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        lastName: e.target.value
                                    })}
                                    id="lastName"
                                    name="lastName"
                                    required
                                /></div>
                            <div className="inp-div"> <label htmlFor="phone">Phone:</label>
                                <input
                                    type="number"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        phone: (e.target.value)
                                    })}
                                    id="phone"
                                    name="phone"

                                /></div>
                            <div className="inp-div"> <label htmlFor="gender" style={{ marginRight: '2%' }}>Gender*</label>
                                <select
                                    id="gender"
                                    name="gender"
                                    required
                                    value={formData.gender}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        gender: e.target.value
                                    })}
                                    style={{ fontSize: '13px' }}
                                >   <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                </select></div>
                            <div className="inp-div"> <label htmlFor="age">Age*</label>
                                <input
                                    type="number"
                                    id="age"
                                    name="age"
                                    value={formData.age}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        age: (e.target.value)
                                    })}
                                /></div>
                            <div className="inp-div"> <label htmlFor="nickname">Nickname:</label>
                                <input
                                    type="text"
                                    id="nickname"
                                    name="nickname"
                                    value={formData.nickname}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        nickname: e.target.value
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
                                onClick={addSingle}>
                                Add Single
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Addsingle;