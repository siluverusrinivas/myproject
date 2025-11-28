import { Avatar, AvatarFallback } from "../ui/avatar";
import { Menu } from "lucide-react";
import { Button } from "../ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import axiosInstance from "../../api/axiosInstance";
import { updateUserProfile, logout } from "../../slices/userSlice";
import { toast } from "sonner";

export const TopBar = ({ onMenuClick }) => {
  const dispatch = useDispatch();

  // Redux user data
  const user = useSelector((state) => state.user.user);

  const [profile, setProfile] = useState({
    username: "",
    email: "",
  });

  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({ username: "", email: "" });
  const [saving, setSaving] = useState(false);

  // Load user from Redux
  useEffect(() => {
    if (user) {
      setProfile({
        username: user.username,
        email: user.email,
      });
    }
  }, [user]);

  // Open Edit Modal
  const handleEdit = () => {
    setEditData({
      username: profile.username,
      email: profile.email,
    });
    setShowEditModal(true);
  };

  // Save profile changes
  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await axiosInstance.put("/profile", {
        username: editData.username,
        email: editData.email,
      });

      // Update Redux store only with username + email
      dispatch(
        updateUserProfile({
          username: res.data.user.username,
          email: res.data.user.email,
        })
      );

      setProfile(editData);
      setShowEditModal(false);

      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error("Failed to update profile");
      console.log("Profile update error:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    window.location.href = "/login";
  };

  return (
    <>
      {/* TOP NAVBAR */}
      <header className="h-16 bg-primary border-b border-border/50 flex items-center justify-between px-6 shadow-md">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuClick}
            className="md:hidden text-primary-foreground hover:bg-white/10"
          >
            <Menu className="h-5 w-5" />
          </Button>

          <h2 className="text-lg font-semibold text-primary-foreground">
            Subscription Management
          </h2>
        </div>

        {/* PROFILE DROPDOWN */}
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Avatar className="h-9 w-9 border-2 border-white/20 cursor-pointer">
              <AvatarFallback className="bg-white/20 text-primary-foreground">
                {profile.username?.charAt(0)?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="w-56 mr-4">
            <DropdownMenuLabel className="flex flex-col">
              <span className="font-semibold capitalize">{profile.username}</span>
              <span className="text-xs text-muted-foreground">{profile.email}</span>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuItem onClick={handleEdit}>Edit Profile</DropdownMenuItem>

            <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      {/* EDIT PROFILE MODAL */}
      {showEditModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowEditModal(false)}
        >
          <div
            className="bg-white p-6 rounded-xl w-full max-w-md shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4">Edit Profile</h2>

            <div className="space-y-4">
              {/* Username */}
              <div>
                <label className="text-sm font-medium">Username</label>
                <input
                  className="w-full border p-2 rounded-lg mt-1"
                  value={editData.username}
                  onChange={(e) =>
                    setEditData({ ...editData, username: e.target.value })
                  }
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-sm font-medium">Email</label>
                <input
                  className="w-full border p-2 rounded-lg mt-1"
                  value={editData.email}
                  onChange={(e) =>
                    setEditData({ ...editData, email: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <Button
                variant="outline"
                onClick={() => setShowEditModal(false)}
                disabled={saving}
              >
                Cancel
              </Button>

              <Button onClick={handleSave} disabled={saving}>
                {saving ? "Saving…" : "Save"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
