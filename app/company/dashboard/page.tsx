"use client";
import { useState } from "react";

interface Applicant {
  id: number;
  name: string;
  skills: string;
  experience: string;
  status: "Applied" | "Interviewing" | "Hired";
}

const JobApplicants = () => {
  const [search, setSearch] = useState("");
  const [applicants, setApplicants] = useState<Applicant[]>([
    { id: 1, name: "Rahul Patil", skills: "React, Node.js", experience: "3 years", status: "Applied" },
    { id: 2, name: "Sneha Kulkarni", skills: "Angular, Java", experience: "2 years", status: "Interviewing" },
    { id: 3, name: "Amit Joshi", skills: "Python, Django", experience: "5 years", status: "Hired" },
  ]);

  const handleStatusChange = (id: number, newStatus: Applicant["status"]) => {
    setApplicants(prev =>
      prev.map(app => (app.id === id ? { ...app, status: newStatus } : app))
    );
  };

  const filteredApplicants = applicants.filter(app =>
    app.name.toLowerCase().includes(search.toLowerCase()) ||
    app.skills.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusBadge = (status: Applicant["status"]) => {
    switch (status) {
      case "Applied":
        return "bg-yellow-100 text-yellow-700";
      case "Interviewing":
        return "bg-blue-100 text-blue-700";
      case "Hired":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-900 text-white flex flex-col">
        <div className="p-4 text-2xl font-bold border-b border-blue-700">Company</div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="block px-3 py-2 rounded hover:bg-blue-700">Dashboard</a>
          <a href="#" className="block px-3 py-2 rounded hover:bg-blue-700">Jobs</a>
          <a href="#" className="block px-3 py-2 rounded bg-blue-700">Applicants</a>
          <a href="#" className="block px-3 py-2 rounded hover:bg-blue-700">Messages</a>
          <a href="#" className="block px-3 py-2 rounded hover:bg-blue-700">Settings</a>
        </nav>
        <div className="p-4 border-t border-blue-700">
          <button className="w-full py-2 bg-red-600 rounded hover:bg-red-700">Logout</button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Applicants</h1>
          <input
            type="text"
            placeholder="Search applicants"
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">All</button>
          <button className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">Applied</button>
          <button className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">Interviewing</button>
          <button className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">Hired</button>
        </div>

        {/* Applicants Table */}
        <div className="bg-white shadow-md rounded-lg overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Skills</th>
                <th className="px-4 py-2">Experience</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredApplicants.map((app) => (
                <tr key={app.id} className="border-t">
                  <td className="px-4 py-2">{app.name}</td>
                  <td className="px-4 py-2">{app.skills}</td>
                  <td className="px-4 py-2">{app.experience}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${getStatusBadge(app.status)}`}
                    >
                      {app.status}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex gap-2">
                      <button className="px-3 py-1 text-xs bg-blue-500 text-white rounded">
                        View
                      </button>
                      <button
                        onClick={() => handleStatusChange(app.id, "Interviewing")}
                        className="px-3 py-1 text-xs bg-green-500 text-white rounded"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleStatusChange(app.id, "Applied")}
                        className="px-3 py-1 text-xs bg-red-500 text-white rounded"
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default JobApplicants;
