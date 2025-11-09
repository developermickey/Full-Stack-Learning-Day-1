import React, { useState } from "react";
import { RegisterUser } from "../../api/auth"; // adjust path based on your folder

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setIsError(false);

    try {
      const res = await RegisterUser(formData);
      console.log("Registration Successful:", res);

      if (res.success) {
        setMessage("Registration successful! Redirecting to login...");
        setTimeout(() => {
          window.location.href = "/login";
        }, 2000);
      } else {
        setIsError(true);
        setMessage(res.message || "Something went wrong.");
      }
    } catch (error) {
      setIsError(true);
      setMessage(error.message || "Server error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-zinc-800 px-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/10 animate-fadeIn">
        <h3 className="text-3xl font-semibold text-center text-white mb-8">
          Create Account 🚀
        </h3>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
          {/* Username */}
          <div>
            <label className="text-gray-300 text-sm font-medium mb-2 block">
              Username
            </label>
            <input
              type="text"
              name="username"
              placeholder="Enter your username"
              value={formData.username}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl bg-white/10 border border-gray-500 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Name */}
          <div>
            <label className="text-gray-300 text-sm font-medium mb-2 block">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl bg-white/10 border border-gray-500 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-gray-300 text-sm font-medium mb-2 block">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl bg-white/10 border border-gray-500 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-gray-300 text-sm font-medium mb-2 block">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl bg-white/10 border border-gray-500 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Message */}
          {message && (
            <p
              className={`text-sm text-center ${
                isError ? "text-red-400" : "text-green-400"
              }`}
            >
              {message}
            </p>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-all duration-200 shadow-lg hover:shadow-indigo-500/50"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>

          <p className="text-gray-400 text-sm text-center mt-4">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-indigo-400 hover:text-indigo-300 font-medium"
            >
              Log In
            </a>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Register;
