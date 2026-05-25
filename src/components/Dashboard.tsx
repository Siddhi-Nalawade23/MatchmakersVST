import { useEffect, useState } from "react";
import "./style.css";
import type { Activity, DashboardData } from "./types/dashboard";
import { RxPerson } from "react-icons/rx";
import { CiHeart, CiStar } from "react-icons/ci";
import { FaArrowTrendUp } from "react-icons/fa6";
import NavbarM from "./NavbarM";
import Loader from "./loader";
import { Navigate, useNavigate } from "react-router-dom";

function Dashboard() {
    const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
    const [activity, setActivity] = useState<Activity[]>([]);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const getDashboardData = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem("token");
                const response = await fetch(
                    `${import.meta.env.VITE_API_BASE_URL}/dashboard/stats`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                console.log(response.status);
                const data: DashboardData =
                    await response.json();
                console.log(data);
                setDashboardData(data);
            } catch (error) {
                console.error(
                    "Error fetching dashboard data:",
                    error
                );
            } finally {
                setLoading(false);
            }
        };
        const getActivity = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/dashboard/activity`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                const data: Activity[] = await response.json();
                console.log(response.status);
                setActivity(data);
            } catch (error) {
                console.error(
                    "Error fetching Activity data:",
                    error
                );
            }
        }
        getDashboardData();
        getActivity();
    }, []);
    if (loading) {
        return <Loader />;
    }
    return (
        <>
            <div style={{ flex: 1, padding: " 0px 10px" }}>
                <NavbarM />
                <div className="inner-div">
                    <div className="hidden">
                        <h1 className="gradient font" style={{
                            background: 'linear-gradient(to right, #7b2ff7, #d946ef)', WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent', fontSize: '36px', fontFamily: 'sans-serif', fontWeight: '800'
                        }}>
                            Dashboard</h1>
                        <p>Welcome to your dashboard</p>
                        {/* stats */}
                        <div className="stats">
                            <div className="stat"> <div className="circle" style={{ backgroundColor: "#7c3aed" }} ><span><RxPerson size={25} color="white" style={{ padding: "2px" }} /></span> </div> Total Singles   {dashboardData?.total_singles}</div>
                            <div className="stat"> <div className="circle" style={{ backgroundColor: "#7c3aed" }}><span><CiHeart size={25} color="white" style={{ padding: "2px" }} /></span></div> Active Matches <br /><span>{dashboardData?.active_matches}</span></div>
                            <div className="stat"> <div className="circle" style={{ backgroundColor: "#7c3aed" }} ><span><FaArrowTrendUp size={25} color="white" style={{ padding: "2px" }} /></span> </div>Success Rate <br /><span>{dashboardData?.success_rate}</span></div>
                        </div>
                        <div className="activity-shortcut-flex">
                            <div className="head-Activity">
                                <p style={{ fontSize: '20px' }}>Recent Activity</p>
                                {activity.map((item, index) => (
                                    <div className="activity" key={index}>
                                        <span
                                            className="circle"
                                            style={{
                                                backgroundColor: "#e1b1f7",
                                                width: "35px",
                                                height: "35px",
                                                borderRadius: "50%",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                            }}
                                        >
                                            {item.type === "PROFILE_UPDATED" && (
                                                <RxPerson size={18} color="purple" style={{ padding: 2 }} />
                                            )}

                                            {item.type === "NEW_REGISTRATION" && (
                                                <CiStar size={18} color="purple" />
                                            )}

                                            {item.type === "NEW_MATCH" && (
                                                <CiHeart size={18} color="purple" />
                                            )}

                                        </span>
                                        <div>
                                            <p style={{ margin: 0 }}>
                                                {item.type === "PROFILE_UPDATED" && "Profile Updated"}
                                                {item.type === "NEW_REGISTRATION" && "New Registration"}
                                                {item.type === "NEW_MATCH" && "New Match"}
                                            </p>
                                            <strong>{item.name}</strong>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="head-Activity">
                                <p style={{ fontSize: '20px' }}>+ Quick Actions</p>
                                <div className="pruple-dash-bar">
                                    <button className="shortcut-btn" onClick={() => navigate('/singles')}>
                                        Add Single
                                        <p>Register a new person</p>
                                    </button>

                                    <button className="shortcut-btn" onClick={() => navigate('/chat')}>
                                        chat
                                        <p>Start a new conversation</p>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Dashboard;