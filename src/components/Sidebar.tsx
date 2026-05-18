import "./style.css";

function Sidebar() {
  return (
   <div className="sidebar">
      <div>
        <h2 className="logo">💜 Shadchan.ai</h2>
        <div className="purplebar" style={{marginBottom:"10px" ,height:"0.1vh"}}></div>
        <ul className="menu">
          <li className="active">Dashboard</li>
          <li>Singles</li>
          <li>Matches</li>
          <li>Chat</li>
          <li>Settings</li>
        </ul>
      </div>

      <button className="logout-btn">
        Sign Out
      </button>
    </div>
  )
}
export default Sidebar;