import logo from "../../assets/images/logo.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../services/auth";
export default function Login() {
  const navigate = useNavigate();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();

  setLoading(true);
  setError("");

  try {
    const data = await login({
      email,
      password,
    });

    localStorage.setItem("token", data.accessToken);
    localStorage.setItem("user", JSON.stringify(data.user));

    navigate("/dashboard");
  } catch (err) {
    setError("Invalid email or password.");
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left Side */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-600 to-blue-800 text-white items-center justify-center p-16">
        <div>
          <h1 className="text-5xl font-bold mb-6">
            Internship Applicant Management
          </h1>

          <p className="text-lg text-blue-100 leading-8 max-w-lg">
            Manage applicants, review profiles, update statuses, and track
            internship applications from one modern dashboard.
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-md">

          <div className="flex justify-center mb-6">
            <img
              src={logo}
              alt="INFNOVA"
              className="w-24"
            />
          </div>

          <h2 className="text-3xl font-bold text-center text-slate-800">
            Welcome Back
          </h2>

          <p className="text-center text-slate-500 mt-2 mb-8">
            Sign in to your administrator account
          </p>

          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label className="block mb-2 font-medium">
                Email
              </label>

              <input
                type="email"
                placeholder="admin@infnova.tech"
                className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Password
              </label>

              <input
                type="password"
                placeholder="••••••••••"
                className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm">
                {error}
              </p>
            )}

            <button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
              disabled={loading}
            >
              Sign In
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}