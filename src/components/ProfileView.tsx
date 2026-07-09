import { useEffect, useState } from "react";
import NavbarM from "./NavbarM"
import { useParams } from "react-router-dom";

function ProfileView() {
    const { sId1 } = useParams();
    const [profileData, setProfileData] = useState(null);
    useEffect(() => {
        const profileView = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch(
                    `${import.meta.env.VITE_API_BASE_URL}/Single/GetBySId1/${sId1}?role=user`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                const data = await response.json();
                console.log(data);
                setProfileData(data);
            } catch (error) {
                console.log(error);
            }
        };
        profileView();
    }, [sId1]);
    return (
        <>
            <NavbarM />
            <div className="innerr-div">
                <div className="parent">
                    <div className="child-one">
                        <div className="singleInfo">
                        </div>
                    </div>
                    <div className="child-two">
                    </div>
                </div>
            </div>
        </>
    );
}
export default ProfileView;