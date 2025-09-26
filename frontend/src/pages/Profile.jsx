import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../api/axios";
import { User, Mail, Lock, Save } from "lucide-react";

export default function Profile() {
  const { user, fetchProfile } = useContext(AuthContext);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);

  const save = async () => {
    try {
      setSaving(true);
      await api.put("/auth/profile", {
        name,
        email,
        password: password || undefined,
      });
      await fetchProfile();
      alert("Profile updated successfully!");
      setPassword("");
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-gradient-to-br from-purple-100 via-amber-50 to-teal-100 p-8 rounded-3xl shadow-2xl mt-6 border border-purple-200">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="mx-auto w-24 h-24 bg-gradient-to-r from-purple-400 to-teal-400 rounded-full flex items-center justify-center mb-3 shadow-lg">
          <User className="w-12 h-12 text-white drop-shadow-md" />
        </div>
        <h2 className="text-3xl font-extrabold text-purple-700 tracking-tight">
          Your Profile
        </h2>
        <p className="text-amber-600 font-medium">
          Keep your information up to date ✨
        </p>
      </div>

      {/* Form */}
      <div className="space-y-5">
        <div className="flex items-center border-2 border-purple-300 rounded-2xl px-3 py-2 bg-white/70 shadow-sm focus-within:ring-2 focus-within:ring-purple-400">
          <User className="text-purple-500 mr-2" />
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full bg-transparent outline-none text-gray-700"
          />
        </div>

        <div className="flex items-center border-2 border-teal-300 rounded-2xl px-3 py-2 bg-white/70 shadow-sm focus-within:ring-2 focus-within:ring-teal-400">
          <Mail className="text-teal-500 mr-2" />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="w-full bg-transparent outline-none text-gray-700"
          />
        </div>

        <div className="flex items-center border-2 border-amber-300 rounded-2xl px-3 py-2 bg-white/70 shadow-sm focus-within:ring-2 focus-within:ring-amber-400">
          <Lock className="text-amber-500 mr-2" />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="New password (leave blank to keep)"
            type="password"
            className="w-full bg-transparent outline-none text-gray-700"
          />
        </div>

        <button
          onClick={save}
          disabled={saving}
          className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-teal-500 via-purple-500 to-amber-500 hover:opacity-90 text-white rounded-2xl font-semibold shadow-lg transition-all duration-200 hover:scale-[1.03] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Save className="w-5 h-5" />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
