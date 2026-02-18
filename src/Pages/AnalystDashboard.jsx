import { getUser, saveRequest } from "../utils/auth";
import { useState } from "react";

export default function AnalystDashboard() {
  const user = getUser();
  const [showProfile, setShowProfile] = useState(false);

  const handleRequestAdmin = () => {
    saveRequest({
      username: user.username,
      requestedRole: "ADMIN",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-50 via-white to-green-100 p-10">
      {/* Welcome Banner */}
      <h1 className="text-3xl font-bold text-green-600 mb-6">
        Analyst Dashboard – Welcome, {user.username} 👩‍💻
      </h1>

      {/* Profile Button */}
      <div className="mb-6">
        <button
          onClick={() => setShowProfile(!showProfile)}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition duration-300"
        >
          {showProfile ? "Hide Profile" : "View Profile"}
        </button>
      </div>

      {/* Profile Details (toggle view) */}
      {showProfile && (
        <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
          <h2 className="text-xl font-semibold mb-4">My Profile</h2>
          <div className="space-y-2 text-gray-700">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Date of Birth:</strong> {user.dob}</p>
            <p><strong>Gender:</strong> {user.gender}</p>
            <p><strong>Nationality:</strong> {user.nationality}</p>
            <p><strong>State:</strong> {user.state}</p>
            <p><strong>City:</strong> {user.city}</p>
            <p><strong>Country:</strong> {user.country}</p>
            <p><strong>Organization:</strong> {user.organization}</p>
            <p><strong>Department:</strong> {user.department}</p>
            <p><strong>Skills:</strong> {user.skills}</p>
            <p><strong>LinkedIn:</strong> {user.linkedin}</p>
            <p><strong>GitHub:</strong> {user.github}</p>
            <p><strong>Portfolio:</strong> {user.portfolio}</p>
            <p><strong>Areas of Analysis:</strong> {user.areasOfAnalysis}</p>
          </div>
        </div>
      )}

      {/* Upload IP Data Section */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Upload IP Data</h2>
        <input
          type="text"
          placeholder="IP Title"
          className="border p-2 w-full mb-4 rounded-lg focus:ring-2 focus:ring-green-400"
        />
        <select className="border p-2 w-full mb-4 rounded-lg focus:ring-2 focus:ring-green-400">
          <option>Patent</option>
          <option>Trademark</option>
          <option>Copyright</option>
        </select>
        <textarea
          placeholder="Description"
          className="border p-2 w-full mb-4 rounded-lg focus:ring-2 focus:ring-green-400"
        />
        <input type="file" className="border p-2 w-full mb-4 rounded-lg" />
        <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition duration-300">
          Submit
        </button>
      </div>

      {/* Update Existing IPs */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Update Existing IPs</h2>
        <input
          type="text"
          placeholder="Search by Filing ID..."
          className="border p-2 w-full mb-4 rounded-lg focus:ring-2 focus:ring-green-400"
        />
        <ul className="space-y-2 text-gray-700">
          <li>📄 Filing #123 – Pending <button className="ml-2 text-blue-600">Edit</button></li>
          <li>📄 Filing #456 – Approved <button className="ml-2 text-blue-600">Edit</button></li>
        </ul>
      </div>

      {/* Analytics Snapshot */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Analytics Snapshot</h2>
        <p className="text-gray-600">📊 You uploaded 10 filings this week</p>
        <p className="text-gray-600">🌍 Most filings from: India, US</p>
        <p className="text-gray-600">📈 Top category: Patents</p>
      </div>

      {/* Collaboration Notes */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Collaboration Notes</h2>
        <textarea
          placeholder="Leave a note for teammates..."
          className="border p-2 w-full mb-4 rounded-lg focus:ring-2 focus:ring-green-400"
        />
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition duration-300">
          Save Note
        </button>
      </div>

      {/* Quick Actions Panel */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="flex gap-4">
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
            Upload New Filing
          </button>
          <button className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600">
            Export Report
          </button>
          <button className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600">
            Assign Task
          </button>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Achievements</h2>
        <div className="flex gap-4">
          <div className="bg-green-100 p-4 rounded-lg text-center">
            🏅 <p className="text-sm">Uploaded 50 filings</p>
          </div>
          <div className="bg-yellow-100 p-4 rounded-lg text-center">
            ⭐ <p className="text-sm">First Update Completed</p>
          </div>
        </div>
      </div>

      {/* Request Admin Access */}
      <div className="mt-8">
        <button
          onClick={handleRequestAdmin}
          className="bg-yellow-500 text-white px-6 py-2 rounded-lg hover:bg-yellow-600 transition duration-300"
        >
          Request Access
        </button>
      </div>
    </div>
  );
}
