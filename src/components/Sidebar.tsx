import "./style.css";
import { useLocation, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
const  removetoken=()=>{
   navigate('/');
   localStorage.removeItem('token');
   localStorage.removeItem('user');
      localStorage.removeItem('refresh_token');

}
  return (
    <div className="sidebar">
      <div>
        <h2 className="logo">💜 Shadchan.ai</h2>
        <div className="purplebar" style={{ marginBottom: "10px", height: "0.1vh" }}></div>
        <ul className="menu">

          <li
            onClick={() => navigate("/dashboard")}
            className={location.pathname === "/dashboard" ? "active" : ""}
          >
            Dashboard
          </li>

          <li
            onClick={() => navigate("/singles")}
            className={location.pathname === "/singles" ? "active" : ""}
          >
            Singles
          </li>
      
          <li
            onClick={() => navigate("/chat")}
            className={location.pathname === "/chat" ? "active" : ""}
          >
            Chat
          </li>

          <li
            onClick={() => navigate("/settings")}
            className={location.pathname === "/settings" ? "active" : ""}
          >
            Settings
          </li>

        </ul>
      </div>

      <button className="logout-btn" onClick={removetoken}>
        Sign Out
      </button>
    </div>
  )
}
export default Sidebar;