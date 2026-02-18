import {
  getUser,
  getAllUsers,
  saveAllUsers,
  getRequests,
  removeRequest,
} from "../utils/auth";

export default function AdminDashboard() {
  const user = getUser();

  if (!user || user.role !== "ADMIN") {
    return <h2 className="text-center mt-20 text-xl">Access Denied</h2>;
  }

  const users = getAllUsers();
  const requests = getRequests();

  const approveRequest = (username) => {
    const updatedUsers = users.map((u) =>
      u.username === username ? { ...u, role: "ANALYST" } : u
    );

    saveAllUsers(updatedUsers);
    removeRequest(username);

    alert("User promoted to ANALYST");
    window.location.reload();
  };

  const revokeAccess = (username) => {
    const updatedUsers = users.map((u) =>
      u.username === username ? { ...u, role: "USER" } : u
    );

    saveAllUsers(updatedUsers);
    alert(`Access revoked for ${username}`);
    window.location.reload();
  };

  // Example data for analytics, audit, top users, feedback
  const filings = [
    { id: 1, type: "Patent", status: "Expiring" },
    { id: 2, type: "Trademark", status: "Active" },
    { id: 3, type: "Patent", status: "Expiring" },
    // ...mock data
  ];

  const auditLog = [
    "Feb 15 – ✅ User Shraddha promoted to Analyst",
    "Feb 14 – ❌ Access revoked for Rahul",
    "Feb 13 – 📌 Admin Sindhu approved 2 requests",
  ];

  const topUsers = [
    { name: "Shraddha", filings: 25 },
    { name: "Rahul", filings: 18 },
    { name: "Meera", filings: 15 },
  ];

  const feedback = [
    { from: "User A", message: "Add dark mode option" },
    { from: "Analyst B", message: "Export filings as Excel" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-red-50 via-white to-red-100 p-10">
      {/* Welcome Banner */}
      <h1 className="text-3xl font-bold text-red-600 mb-6">
        Admin Dashboard – Welcome, {user.username} 🔑
      </h1>

      {/* Threshold Alerts */}
      {filings.filter((f) => f.status === "Expiring").length > 50 && (
        <div className="bg-red-100 text-red-700 p-4 rounded mb-6">
          ⚠️ Alert: More than 50 filings are expiring this week!
        </div>
      )}

      {/* System Overview */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">System Overview</h2>
        <p className="text-gray-600">👥 Total Users: {users.length}</p>
        <p className="text-gray-600">📩 Pending Requests: {requests.length}</p>
      </div>

      {/* Role Requests */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Role Requests</h2>
        {requests.length === 0 && (
          <p className="text-gray-600">No pending requests</p>
        )}
        {requests.map((r, index) => (
          <div
            key={index}
            className="border p-4 mb-3 rounded flex justify-between items-center hover:shadow-md transition"
          >
            <span className="text-gray-700">
              {r.username} wants ANALYST access
            </span>
            <button
              onClick={() => approveRequest(r.username)}
              className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 transition"
            >
              Approve
            </button>
          </div>
        ))}
      </div>

      {/* Credential Control */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Credential Control</h2>
        <ul className="space-y-2 text-gray-700">
          {users.map((u, index) => (
            <li key={index} className="flex justify-between items-center">
              <span>
                {u.username} – Role: {u.role}
              </span>
              {u.role !== "USER" && (
                <button
                  onClick={() => revokeAccess(u.username)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                >
                  Revoke
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Role-based Analytics (simple counts) */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Role-based Analytics</h2>
        <p className="text-gray-600">
          Users: {users.filter((u) => u.role === "USER").length}
        </p>
        <p className="text-gray-600">
          Analysts: {users.filter((u) => u.role === "ANALYST").length}
        </p>
        <p className="text-gray-600">
          Admins: {users.filter((u) => u.role === "ADMIN").length}
        </p>
      </div>

      {/* Audit Timeline */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Audit Timeline</h2>
        <ul className="border-l-2 border-gray-300 pl-4 space-y-2 text-gray-600">
          {auditLog.map((log, index) => (
            <li key={index}>{log}</li>
          ))}
        </ul>
      </div>

      {/* Top Users Panel */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-xl font-semibold mb-4">Top Users</h2>
        <ol className="list-decimal pl-5 text-gray-700">
          {topUsers.map((u, index) => (
            <li key={index}>
              {u.name} – {u.filings} filings
            </li>
          ))}
        </ol>
      </div>

      {/* Feedback Inbox */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Feedback Inbox</h2>
        <ul className="space-y-2 text-gray-600">
          {feedback.map((f, index) => (
            <li key={index}>
              💬 “{f.message}” – {f.from}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
