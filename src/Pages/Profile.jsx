import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    return (
      savedUser || {
        name: "",
        email: "",
        phone: "",
        dob: "",
        gender: "",
        profilePic: "",
        role: "",
        organization: "",
        department: "",
        skills: "",
        linkedin: "",
        github: "",
        portfolio: "",
        address: "",
        city: "",
        state: "",
        country: "",
        postalCode: "",
        altEmail: "",
        emergencyContact: "",
        theme: "light",
        notifications: true,
        bio: "",
        areasOfAnalysis: "",
        password: "",
        profileComplete: false,
      }
    );
  });

  const [editing, setEditing] = useState(() => !user.profileComplete);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => setUser({ ...user, profilePic: reader.result });
    if (file) reader.readAsDataURL(file);
  };

  const handleSave = () => {
  // Validate required fields
  if (!user.name || !user.email || !user.phone || !user.role ) {
    alert("Please fill in all required fields (Name, Email, Phone, Role, Password)");
    return;
  }

  // Mark profile as complete
  const updatedUser = { ...user, profileComplete: true };

  // Save updated user back to localStorage
  localStorage.setItem("user", JSON.stringify(updatedUser));
  setUser(updatedUser);
  setEditing(false);

  alert("Profile Updated!");

  // Redirect based on role
  if (updatedUser.role === "USER") navigate("/user");
  if (updatedUser.role === "ANALYST") navigate("/analyst");
  if (updatedUser.role === "ADMIN") navigate("/admin");
};


  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-[700px]">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Professional Profile</h2>

        <img
          src={user.profilePic || "https://via.placeholder.com/150"}
          alt="profile"
          className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-blue-400 mb-6"
        />

        {editing ? (
          <form className="grid grid-cols-2 gap-4 text-sm">
            {/* Identity */}
            <input type="file" onChange={handleImage} className="col-span-2" />
            <input type="text" name="name" value={user.name} onChange={handleChange} placeholder="Full Name" className="border p-2 rounded" />
            <input type="email" name="email" value={user.email} onChange={handleChange} placeholder="Email" className="border p-2 rounded" />
            <input type="tel" name="phone" value={user.phone} onChange={handleChange} placeholder="Phone Number" className="border p-2 rounded" />
            <input type="date" name="dob" value={user.dob} onChange={handleChange} className="border p-2 rounded" />
            <select name="gender" value={user.gender} onChange={handleChange} className="border p-2 rounded">
              <option value="">Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
<select
  name="role"
  value={user.role}
  onChange={handleChange}
  className="border p-2 rounded col-span-2"
>
  <option value="">Select Role</option>
  <option value="USER">User</option>
  <option value="ANALYST">Analyst</option>
  <option value="ADMIN">Admin</option>
</select>
            {/* Location Dropdowns */}
            <select name="state" value={user.state} onChange={handleChange} className="border p-2 rounded">
              <option value="">Select State</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Tamil Nadu">Tamil Nadu</option>
            </select>
            <select name="city" value={user.city} onChange={handleChange} className="border p-2 rounded">
              <option value="">Select City</option>
              <option value="Bengaluru">Bengaluru</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Chennai">Chennai</option>
            </select>
            <select name="country" value={user.country} onChange={handleChange} className="border p-2 rounded">
              <option value="">Select Country</option>
              <option value="India">India</option>
              <option value="USA">USA</option>
              <option value="UK">UK</option>
            </select>

            {/* Role-specific fields */}
            {user.role === "USER" && (
              <select name="theme" value={user.theme} onChange={handleChange} className="border p-2 rounded">
                <option value="light">Light Mode</option>
                <option value="dark">Dark Mode</option>
              </select>
            )}

            {user.role === "ANALYST" && (
              <>
                <input type="text" name="organization" value={user.organization} onChange={handleChange} placeholder="Organization" className="border p-2 rounded" />
                <input type="text" name="department" value={user.department} onChange={handleChange} placeholder="Department" className="border p-2 rounded" />
                <textarea name="skills" value={user.skills} onChange={handleChange} placeholder="Skills / Expertise" className="border p-2 rounded col-span-2" />
                <input type="url" name="linkedin" value={user.linkedin} onChange={handleChange} placeholder="LinkedIn URL" className="border p-2 rounded" />
                <input type="url" name="github" value={user.github} onChange={handleChange} placeholder="GitHub URL" className="border p-2 rounded" />
                <input type="url" name="portfolio" value={user.portfolio} onChange={handleChange} placeholder="Portfolio URL" className="border p-2 rounded col-span-2" />
                <select name="areasOfAnalysis" value={user.areasOfAnalysis} onChange={handleChange} className="border p-2 rounded col-span-2">
                  <option value="">Select Area of Analysis</option>
                  <option value="Patents">Patents</option>
                  <option value="Trademarks">Trademarks</option>
                  <option value="Copyrights">Copyrights</option>
                  <option value="Market Trends">Market Trends</option>
                </select>
              </>
            )}

            {user.role === "ADMIN" && (
              <>
                <input type="email" name="altEmail" value={user.altEmail} onChange={handleChange} placeholder="Alternate Email" className="border p-2 rounded" />
                <input type="tel" name="emergencyContact" value={user.emergencyContact} onChange={handleChange} placeholder="Emergency Contact" className="border p-2 rounded" />
                <select name="security" value={user.security || ""} onChange={handleChange} className="border p-2 rounded">
                  <option value="">Security Settings</option>
                  <option value="2fa">2FA Enabled</option>
                  <option value="passwordReset">Password Reset Options</option>
                  <option value="accessControl">Access Control</option>
                </select>
              </>
            )}

                        {/* Password Reset for all */}
            {/* Password Reset for all */}
<button
  type="button"
  onClick={() => alert("Password reset link has been sent to your email")}
  className="col-span-2 bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
>
  Reset Password
</button>

            <button
              type="button"
              onClick={handleSave}
              className="col-span-2 bg-green-500 text-white py-2 rounded hover:bg-green-600"
            >
              Save Profile
            </button>
          </form>
        ) : (
          <div className="text-left space-y-2">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Date of Birth:</strong> {user.dob}</p>
            <p><strong>Gender:</strong> {user.gender}</p>
            <p><strong>Nationality:</strong> {user.nationality}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <p><strong>State:</strong> {user.state}</p>
            <p><strong>City:</strong> {user.city}</p>
            <p><strong>Country:</strong> {user.country}</p>

            {user.role === "ANALYST" && (
              <>
                <p><strong>Organization:</strong> {user.organization}</p>
                <p><strong>Department:</strong> {user.department}</p>
                <p><strong>Skills:</strong> {user.skills}</p>
                <p><strong>LinkedIn:</strong> {user.linkedin}</p>
                <p><strong>GitHub:</strong> {user.github}</p>
                <p><strong>Portfolio:</strong> {user.portfolio}</p>
                <p><strong>Areas of Analysis:</strong> {user.areasOfAnalysis}</p>
              </>
            )}

            {user.role === "ADMIN" && (
              <>
                <p><strong>Alternate Email:</strong> {user.altEmail}</p>
                <p><strong>Emergency Contact:</strong> {user.emergencyContact}</p>
                <p><strong>Security Settings:</strong> {user.security}</p>
              </>
            )}

            {user.role === "USER" && (
              <p><strong>Theme:</strong> {user.theme}</p>
            )}

            <div className="mt-4">
              <button
                onClick={() => setEditing(true)}
                className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition duration-300 mr-2"
              >
                Edit
              </button>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition duration-300"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
