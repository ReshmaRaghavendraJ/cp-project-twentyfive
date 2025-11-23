import { Link, useNavigate } from "react-router-dom";
import Navbarss from "./Navbarss";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Login() {
  const users = ["Admin", "Censusstaffs", "Teachingstaffs"];
  const [selectedUser, setSelectedUser] = useState("");
  const [emailid, setEmailid] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleUserChange = (e) => {
    setSelectedUser(e.target.value);
  };

  function handlelogincheck(e) {
    e.preventDefault();

    if (!selectedUser) {
      toast.error("Please select a user type!");
      return;
    }

    if (!emailid || !password) {
      toast.error("Please enter both email and password!");
      return;
    }

    if (selectedUser === "Admin") {
      axios
        .get(`http://localhost:8080/adminlogincheck/${emailid}/${password}`)
        .then((res) => {
          sessionStorage.setItem("admnid", res.data.adminid);
          navigate("/Admindashboard");
        })
        .catch((err) => {
          toast.error(err.response?.data);
        });
    }

    if (selectedUser === "Censusstaffs") {
      axios
        .get(`http://localhost:8080/censusstaffslogincheck/${emailid}/${password}`)
        .then((res) => {
          sessionStorage.setItem("censusstaffsid", res.data.censusstaffsid);
          navigate("/Censusstaffsdashboard");
        })
        .catch((err) => {
          toast.error(err.response?.data || "Invalid credentials");
        });
    }

    if (selectedUser === "Teachingstaffs") {
      axios
        .get(`http://localhost:8080/teachingstaffslogincheck/${emailid}/${password}`)
        .then((res) => {
          sessionStorage.setItem("staffsid", res.data.staffsid);
          navigate("/Teachingstaffsdashboard");
        })
        .catch((err) => {
          toast.error(err.response?.data || "Invalid credentials");
        });
    }
  }

  return (
    <>
      <Navbarss />

      <div className="bg-purple-100 flex justify-center items-center h-screen">
        {/* Left Side Image */}
        <div className="w-1/2 h-screen hidden lg:block">
          <img
            src="https://media.assettype.com/deccanherald%2F2025-04-21%2Fbdgj4tud%2FiStock-1208414829.jpg?w=undefined&auto=format%2Ccompress&fit=max"
            alt="Placeholder"
            className="object-cover w-full h-full"
          />
        </div>

        {/* Login Form */}
        <div className="lg:p-36 md:p-52 sm:p-20 p-8 w-full lg:w-1/2">
          <h1 className="text-2xl font-semibold mb-4">Login</h1>

          <form onSubmit={handlelogincheck}>
            {/* User Type Dropdown */}
            <div className="mb-4">
              <label className="block text-gray-600 mb-1">Select User Type:</label>
              <select
                value={selectedUser}
                onChange={handleUserChange}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
              >
                <option value="">-- Choose Option --</option>
                {users.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-gray-600">Email ID</label>
              <input
                type="text"
                value={emailid}
                onChange={(e) => setEmailid(e.target.value)}
                autoComplete="off"
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="block text-gray-800">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="off"
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="bg-red-500 hover:bg-blue-600 text-white font-semibold rounded-md py-2 px-4 w-full"
            >
              Login
            </button>
          </form>

          {/* Signup Link */}
          <div className="mt-6 text-green-800 text-center font-bold">
            <Link to="/register" className="hover:underline">
              Sign up Here
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
