// pages/Login/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [selectedRole, setSelectedRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const roles = [
    {
      id: "admin",
      title: "Administrator",
      description: "Manage organization and oversee all operations",
      icon: "🔧",
      route: "/admin/dashboard",
    },
    {
      id: "client",
      title: "Client",
      description: "Post projects and hire service providers",
      icon: "👤",
      route: "/client/dashboard",
    },
    {
      id: "provider",
      title: "Service Provider",
      description: "Find gigs and offer your services",
      icon: "💼",
      route: "/provider/dashboard",
    },
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (!selectedRole) {
      alert("Please select a role");
      return;
    }

    // Dummy authentication - in real app, validate credentials with backend
    if (email && password) {
      // Store user role in localStorage
      localStorage.setItem("userRole", selectedRole);
      localStorage.setItem("isAuthenticated", "true");
      
      // Navigate to appropriate dashboard
      const role = roles.find((r) => r.id === selectedRole);
      navigate(role.route);
    } else {
      alert("Please enter email and password");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="md:flex">
          {/* Left side - Branding */}
          <div className="md:w-2/5 bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white flex flex-col justify-center">
            <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
            <p className="text-blue-100 mb-6">
              Sign in to access your personalized dashboard and manage your activities.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span className="text-sm">Secure authentication</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span className="text-sm">Role-based access</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span className="text-sm">Easy management</span>
              </div>
            </div>
          </div>

          {/* Right side - Login form */}
          <div className="md:w-3/5 p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Sign In</h2>
              <p className="text-gray-600">Choose your role and enter credentials</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Role Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select Your Role
                </label>
                <div className="grid grid-cols-1 gap-3">
                  {roles.map((role) => (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role.id)}
                      className={`
                        p-4 rounded-lg border-2 text-left transition-all
                        ${
                          selectedRole === role.id
                            ? "border-blue-500 bg-blue-50 shadow-md"
                            : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                        }
                      `}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{role.icon}</span>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">
                            {role.title}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {role.description}
                          </p>
                        </div>
                        {selectedRole === role.id && (
                          <span className="text-blue-600 text-xl">✓</span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Email Input */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  required
                />
              </div>

              {/* Password Input */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  required
                />
              </div>

              {/* Demo Credentials */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-xs font-medium text-yellow-800 mb-1">
                  Demo Credentials:
                </p>
                <p className="text-xs text-yellow-700">
                  Email: demo@example.com | Password: demo123
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
              >
                Sign In
              </button>

              {/* Footer Links */}
              <div className="text-center text-sm text-gray-600">
                <a href="#" className="hover:text-blue-600">
                  Forgot password?
                </a>
                <span className="mx-2">•</span>
                <a href="#" className="hover:text-blue-600">
                  Create account
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;