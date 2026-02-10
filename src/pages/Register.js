function Register() {
  return (
    <div className="flex justify-center items-center h-screen">
      <form className="bg-white p-6 rounded shadow-md w-80">
        <h2 className="text-2xl font-bold mb-4">Register</h2>
        <input
          type="text"
          placeholder="Name"
          className="w-full p-2 mb-3 border rounded"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-3 border rounded"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-3 border rounded"
        />
        <select className="w-full p-2 mb-3 border rounded">
          <option>User</option>
          <option>Analyst</option>
          <option>Admin</option>
        </select>
        <button className="bg-green-500 text-white w-full p-2 rounded">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;
