import { useEffect, useState } from "react";

type User = {
    id: number;
    name: string;
    email: string;
};

function NavbarM() {
    const [user, setuser] = useState<User | null>(null);
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            const payload = JSON.parse(atob(token.split(".")[1]));
            console.log(payload.id);
            console.log(payload.name);
            console.log(payload.email);

            setuser(payload);
        }

    }, []);
    return (
        <nav className="navbar">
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