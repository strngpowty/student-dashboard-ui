import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const LoginPage = () => {
  const [email, setEmail] = useState("jrubyj@bp.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();
    setError(null);

    try {
      const response = await axios.post(
        `${API_BASE_URL}/auth/login`,        
        {
          email,
          password,
        },
        { withCredentials: true }
      );

      console.log("Login successful:", response.data);
      navigate("/dashboard");
    } catch (error) {
      console.error("Login failed:", error.response.data);
      setError(
        error.response.data.message || "An error occurred during login."
      );
    }
  };

  const handleInputFocus = () => {
    setError(null);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-indigo-600">
      <div className="p-10 bg-white rounded-lg shadow-xl w-96">
        <h2 className="text-2xl font-semibold text-center text-indigo-600">
          Welcome Back!
        </h2>
        <div className="mt-2 min-h-[20px]">
          <p className="text-sm text-center text-red-600">{error}</p>
        </div>
        <form onSubmit={handleLogin} className="mt-6 space-y-6">
          <div>
            <label htmlFor="email" className="block mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={handleInputFocus}
              className="w-full p-2 border rounded"
            />
          </div>
          <div>
            <label htmlFor="password" className="block mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={handleInputFocus}
              className="w-full p-2 border rounded"
            />
          </div>
          <button
            type="submit"
            className="w-full px-4 py-2 font-semibold text-white bg-indigo-600 rounded hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
