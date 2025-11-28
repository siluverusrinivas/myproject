import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const res = await axiosInstance.get("/profile");
        setUser(res.data.user);
      } catch (error) {
        console.error("Profile fetch error:", error);
        // if backend returned 401 and you don't have refresh logic, redirect to login
        if (error.response?.status === 401) {
          // if you have refresh-token logic in axios instance this may be retried automatically
          // otherwise redirect to login
          navigate("/login");
        } else {
          setErr("Failed to load profile");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  if (loading) return <div className="p-6">Loading profile...</div>;
  if (err) return <div className="p-6 text-red-600">{err}</div>;

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Profile</h2>
      {user ? (
        <div>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
          <p className="text-sm text-gray-500 mt-2">Joined: {new Date(user.createdAt).toLocaleString()}</p>
        </div>
      ) : (
        <p>No user data</p>
      )}
    </div>
  );
};

export default Profile;
