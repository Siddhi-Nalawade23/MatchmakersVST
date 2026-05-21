import { useEffect, useState } from "react";

type User = {
    id: number;
    name: string;
    email: string;
};

function NavbarM() {
    const [user, setuser] = useState<User | null>(null);
   useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
        setuser(JSON.parse(storedUser));
    }
}, []);
    return (
        <nav className="navbar" style={{position:'fixed', width:'87%',marginLeft:'13%',background:'white'}}>
            <div className="hiddenNAV">
                <div className="nameNav">
                    <div className="purplebar"></div>
                    Welcome back
                    <div className="profileText">
                        {user?.name || "User"} 
                        <br />
                        {user?.email || ""}
                    </div>
                </div>
                <div className="profileSettings">
                </div>
            </div>
        </nav>
    );
}

export default NavbarM;