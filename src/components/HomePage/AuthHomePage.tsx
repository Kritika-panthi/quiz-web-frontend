import axios from "axios";
import { useEffect, useState } from "react";
import MyInformation from "../../MyInformation";

export interface IGetUserList {
    _id: string;
    name: string;
    email: string;
    password: string;
    role: string;
    __v: number;
}

function AuthHomePage() {
    const [users, setUsers] = useState<IGetUserList[]>([]);

   useEffect(() => {
        const accessToken = localStorage.getItem("accessToken");
        if (!accessToken) return;
        async function fetchData() {
            axios
            .get("http://localhost:3000/users/list", {
                headers:  {
                    Authorization: `Bearer ${accessToken}`,
                },
            })
            .then((response) => {
                const userList: IGetUserList[] = response?.data?.users || [];
                setUsers(userList);
            })      
            .catch((error) => {
                console.log("error => ", error);
                const errors = error?.response?.data?.message || "An error occurred";
                alert(errors);
            });    
        }
        fetchData();
    }, []);

    return (
            <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Welcome to the Home Page
      </h1>

      {users.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">No users found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {users.map((user) => (
            <div
              key={user._id}
              className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <MyInformation
                id={user._id}
                name={user.name}
                email={user.email}
              />
            </div>
          ))}
        </div>
      )}
    </div>
    );

}

export default AuthHomePage;