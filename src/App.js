import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import './App.css';
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() { return ( 
<Router> <nav className="bg-gray-800 p-4 text-white">
   <Link to="/" className="mr-4">Home </Link>
    <Link to="/login" className="mr-4">Login </Link> 
    <Link to="/register" className="mr-4">Register </Link>
     <Link to="/profile" className="mr-4">Profile </Link> 
     <Link to="/dashboard">Dashboard</Link> </nav> <Routes>
       <Route path="/" element={<h1>Homepage</h1>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register/>} />
         <Route path="/profile" element={<h1>Profile Page</h1>} />
          <Route path="/dashboard" element={<h1>Dashboard</h1>} /> 
          </Routes> 
          </Router> 
          ); } 
          export default App;
