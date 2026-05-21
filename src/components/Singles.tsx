import { useEffect, useState } from "react";
import NavbarM from "./NavbarM";
import Card from 'react-bootstrap/Card';
import { RxPerson } from "react-icons/rx";
import { CiHeart } from "react-icons/ci";
import { FaArrowTrendUp } from "react-icons/fa6";
import type { DashboardData } from "./types/dashboard";
import { Navigate, useNavigate } from "react-router";
import Loader from "./loader";

function Singles() {
    const [single, setSingle] = useState<any[]>([]);
    const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    useEffect(() => {
        const getSingles = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem("token");
                const response = await fetch(
                    `${import.meta.env.VITE_API_BASE_URL}/Single/GetAll`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                const data = await response.json();
                console.log(data);
                setSingle(data);

            } catch (error) {
                console.log("Error:", error);
            } finally {
                setLoading(false);
            }
        };
        getSingles();
    }, []);

    if (loading) {
        return <Loader />;
    }
    return (
        <div style={{ width: '100%' }}>
            <NavbarM />
            <div className="inn-div" style={{ padding: '1%' }}>
                <div header-text-cards style={{ marginTop: '5%' }}>
                    <div >
                        <h1 style={{
                            background: 'linear-gradient(to right, #7b2ff7, #d946ef)', paddingLeft: '2%', WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent', fontSize: '36px', fontFamily: 'sans-serif', fontWeight: '800'
                        }}>Singles Directory</h1>
                        <p style={{ paddingLeft: '2%' }}>manage and view all register singles</p>
                        <button className="addsingle" onClick={() => navigate('/add-single')} >
                            + Add New Single
                        </button>
                        <div style={{ paddingLeft: '1%' }}>
                            <input type="text" className="seachbar" placeholder="🔍 Search by name, age, gender, etc." />
                        </div>
                        <div className="stats">
                            <div className="stat" style={{ height: "60px" }}> <div className="circle" style={{ backgroundColor: "#7c3aed" }} ><span><RxPerson size={25} color="white" style={{ padding: "2px" }} /></span> </div> Total Singles   {dashboardData?.total_singles}</div>
                            <div className="stat" style={{ height: "60px" }}> <div className="circle" style={{ backgroundColor: "#7c3aed" }}><span><CiHeart size={25} color="white" style={{ padding: "2px" }} /></span></div> Active Matches <br /><span>{dashboardData?.active_matches}</span></div>
                            <div className="stat" style={{ height: "60px" }}> <div className="circle" style={{ backgroundColor: "#7c3aed" }} ><span><FaArrowTrendUp size={25} color="white" style={{ padding: "2px" }} /></span> </div>Success Rate <br /><span>{dashboardData?.success_rate}</span></div>
                        </div>
                    </div>
                    <div className="cards">
                        {single.map((item: any, index: number) => (
                            <Card key={index} style={{ width: '100%' }}>
                                <Card.Body className="card-body" style={{
                                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', border: '2px solid #e4ebfa', borderRadius: '20px',
                                    width: '90%',
                                    display: 'flex', flexDirection: 'column',
                                    justifyContent: 'center', padding: '15px 15px',
                                    height: '200px', fontSize: '15px'
                                }}>
                                    <Card.Title>
                                        <p> {item.firstName} {item.lastName}</p>

                                    </Card.Title>
                                    <Card.Text style={{ fontSize: '15px' }}>
                                        <div style={{ color: 'rgb(124, 58, 237)' }}>special Code: {item.specialCode}</div>
                                        Phone: {item.phone}
                                        <br />
                                        Age: {item.age}
                                        <br />
                                        Gender: {item.gender}
                                        <br />
                                        <p>Email: {item.email}</p>
                                        <br />
                                        <button style={{
                                            background: 'linear-gradient(to right, #7b2ff7, #d946ef)', color: 'white',
                                            border: 'none', padding: '10px',
                                            borderRadius: '15px',
                                            cursor: 'pointer',
                                            width: '95%',
                                            fontSize: '16px',
                                            height: '40px',
                                            textAlign: 'center',

                                        }}>View Details</button>
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        ))}

                    </div>
                </div>

            </div>

        </div>
    );
}
export default Singles;