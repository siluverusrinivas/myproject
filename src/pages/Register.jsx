import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { toast } from "sonner";

const Register = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    role: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axiosInstance.post("/register", user);

      const accessToken = res.data.accessToken;
      const refreshToken = res.data.refreshToken;

      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);

      toast.success("Registered successfully!", {
        position: "bottom-right",
        duration: 2500,
      });

      navigate("/login");
    } catch (err) {
      console.error("Register Error:", err);
      toast.error("Registration failed!", {
        position: "bottom-right",
        duration: 2500,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-card border border-border rounded-xl shadow-lg p-8"
      >
        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-8">
          Create an Account
        </h1>

        <div className="space-y-6">
          {/* Username */}
          <div>
            <label className="block mb-1 font-medium">Username</label>
            <input
              type="text"
              name="username"
              className="w-full border border-input bg-background rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter your username"
              value={user.username}
              onChange={handleChange}
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              name="email"
              className="w-full border border-input bg-background rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter your email"
              value={user.email}
              onChange={handleChange}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 font-medium">Password</label>
            <input
              type="password"
              name="password"
              className="w-full border border-input bg-background rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter your password"
              value={user.password}
              onChange={handleChange}
            />
          </div>

          {/* Role */}
          <div>
            <label className="block mb-1 font-medium">Select Role</label>
            <select
              name="role"
              className="w-full border border-input bg-background rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary"
              value={user.role}
              onChange={handleChange}
            >
              <option value="">Select a role</option>
              <option value="USER">User</option>
              <option value="SUPER_USER">Super User</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Register"}
          </button>

          {/* Link to Login */}
          <p className="text-center text-sm mt-4">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary font-medium hover:underline"
            >
              Login here
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Register;
