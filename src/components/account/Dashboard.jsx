import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchAll } from '../../utils/api_utils.js';
export default function Dashboard() {
    const [profile, setProfile] = useState(null);
    const [errors, setErrors] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchAll("profile").then((result) => {
            if (result.status == "success"){
                setProfile(result.data);
                console.log(result.data);
            } else if (result.statusCode == 401){
                navigate("/account/login");
            } else {
                setErrors(result.errors);
            }
        });
    }, []);

    return profile && (
        <>
            {errors.length > 0 && (
                <div className="text-red-600">
                    {errors.map((error) => (
                        <p>{error}</p>
                    ))}
                </div>
            )}
            <div id="profile" className="p-5 bg-gray-800">
                <div><strong>Name: </strong>{profile.name || ""}</div>
                <div><strong>Username: </strong>{profile.userName}</div>
                <div><strong>Email: </strong>{profile.email}</div>
                <div><strong>Phone Number: </strong>{profile.phoneNumber || ""}</div>
            </div>
            <div className="grid grid-cols-3">
                <a className="ml-auto p-2 bg-amber-600 rounded-lg text-white hover:bg-amber-500 hover:text-black w-25" href="/projects"><div>Projects</div></a>
                <a className="mx-auto p-2 bg-amber-600 rounded-lg text-white hover:bg-amber-500 hover:text-black w-25" href="/comments"><div>Comments</div></a>
                <a className="p-2 bg-amber-600 rounded-lg text-white hover:bg-amber-500 hover:text-black w-25" href="/vocab"><div>Vocab</div></a>
            </div>
        </>
    )
}
