import { getUser } from "../utils/auth";
import { useState } from "react";

export default function UserDashboard() {
  const user = getUser();
  const [showProfile, setShowProfile] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 via-white to-indigo-100 p-10">
      {/* Welcome Banner */}
      <h1 className="text-3xl font-bold text-indigo-600 mb-6">
        Welcome, {user.username} 👋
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
            <p><strong>Theme:</strong> {user.theme}</p>
          </div>
        </div>
      )}

      {/* Search Section */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Search IP</h2>
        <input
          type="text"
          placeholder="Search patent..."
          className="border p-2 w-full mb-4 rounded-lg focus:ring-2 focus:ring-indigo-400"
        />
        {/* Smart Search Suggestions */}
        <div className="flex gap-2 text-sm text-gray-600">
          <span className="px-2 py-1 bg-gray-200 rounded cursor-pointer">Patent</span>
          <span className="px-2 py-1 bg-gray-200 rounded cursor-pointer">Trademark</span>
          <span className="px-2 py-1 bg-gray-200 rounded cursor-pointer">Copyright</span>
        </div>
      </div>

      {/* Saved Searches */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h3 className="text-lg font-semibold mb-3">Saved Searches</h3>
        <ul className="list-disc pl-5 text-gray-700">
          <li>Patent filings in 2025</li>
          <li>Trademark disputes in India</li>
        </ul>
      </div>

      {/* Recent Activity Timeline */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h3 className="text-lg font-semibold mb-3">Recent Activity</h3>
        <ul className="space-y-2 text-gray-600">
          <li>🔍 You searched for Filing X yesterday</li>
          <li>📌 You pinned Filing Y last week</li>
        </ul>
      </div>

      {/* Gamification Badges */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h3 className="text-lg font-semibold mb-3">Achievements</h3>
        <div className="flex gap-4">
          <div className="bg-indigo-100 p-4 rounded-lg text-center">
            🏅 <p className="text-sm">First Search Completed</p>
          </div>
          <div className="bg-green-100 p-4 rounded-lg text-center">
            ⭐ <p className="text-sm">10 Filings Tracked</p>
          </div>
        </div>
      </div>
    </div>
  );
}
