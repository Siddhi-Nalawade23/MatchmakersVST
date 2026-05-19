import "./style.css";
import { useNavigate } from "react-router-dom";
function Sidebar() {
  const navigate = useNavigate();
  return (
   <div className="sidebar">
      <div>
        <h2 className="logo">💜 Shadchan.ai</h2>
        <div className="purplebar" style={{marginBottom:"10px" ,height:"0.1vh"}}></div>
        <ul className="menu">
          <li onClick={()=>{navigate("/dashboard")}} className="active">Dashboard</li>
          <li onClick={()=>{navigate("/singles")}}>Singles</li>
          <li onClick={()=>{navigate("/matches")}}>Matches</li>
          <li onClick={()=>{navigate("/chat")}}>Chat</li>
          <li onClick={()=>{navigate("/settings")}}>Settings</li>
        </ul>
      </div>

      <button className="logout-btn">
        Sign Out
      </button>
    </div>
  )
}
export default Sidebar;