"use client";
import { companysignOut, signOut } from "@/actions/auth";
import React, { useState } from "react";

const CLogout = () => {
  const [loading, setLoading] = useState(false);

  const handleLogout = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    await companysignOut(); // Call the signOut function from actions/auth
    // Optionally, you can redirect or show a message after logout
    // For example, you can redirect to the login page: 
    setLoading(false);
  }; 

  return (
    <div className="bg-gray-600 text-white text-sm px-4 py-2 rounded-md cursor-pointer">
      <form onSubmit={handleLogout}>
        <button type="submit" disabled={loading}>
          {loading ? "Signing out..." : "Sign out"}
        </button>
      </form>
    </div>
  );
};

export default CLogout;
