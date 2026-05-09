"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import Image from "next/image";
import { assets } from "../../../Assests/assets";
import Link from "next/link";
import { Eye, EyeOff, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Login successful!");
        localStorage.setItem("adminToken", data.token);
        setTimeout(() => router.push("/admin"), 1000);
      } else {
        setError(data.message || "Invalid credentials");
        toast.error(data.message || "Invalid credentials");
      }
    } catch (error) {
      setError("Login failed");
      toast.error("Login failed");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-12">
      <ToastContainer theme="dark" position="top-center" />

      <div className="w-full max-w-md">
        {/* Logo Section */}
        <div className="flex justify-center mb-12">
          <Link
            href="/"
            className="hover:scale-110 transition-transform duration-300"
          >
            <Image
              src={assets.logo}
              alt="Blog Logo"
              width={140}
              className="h-auto"
            />
          </Link>
        </div>

        {/* Login Card */}
        <div className="border-4 border-black bg-white shadow-[-12px_12px_0px_#000000]">
          {/* Card Header */}
          <div className="border-b-4 border-black px-8 py-8">
            <h1 className="text-3xl font-black text-center mb-2 tracking-tight">
              ADMIN LOGIN
            </h1>
            <p className="text-center text-sm text-gray-600 font-medium">
              Sign in to access the admin panel
            </p>
          </div>

          {/* Card Content */}
          <form onSubmit={handleLogin} className="px-8 py-8">
            {/* Error Message */}
            {error && (
              <div className="mb-6 bg-red-50 border-2 border-red-200 p-4">
                <p className="text-sm text-red-700 font-medium">{error}</p>
              </div>
            )}

            {/* Email Field */}
            <div className="mb-6 space-y-2">
              <label className="block text-sm font-bold text-gray-900">
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@blog.com"
                required
                disabled={loading}
                className="w-full px-5 py-3 border-2 border-black bg-white text-base focus:outline-none focus:bg-gray-50 transition-colors duration-200 font-medium"
              />
            </div>

            {/* Password Field */}
            <div className="mb-8 space-y-2">
              <label className="block text-sm font-bold text-gray-900">
                PASSWORD
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  disabled={loading}
                  className="w-full px-5 py-3 border-2 border-black bg-white text-base focus:outline-none focus:bg-gray-50 transition-colors duration-200 pr-12 font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-black transition-colors duration-200 p-1"
                  tabIndex="-1"
                  disabled={loading}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white font-bold py-4 px-6 border-2 border-black shadow-[-6px_6px_0px_#000000] hover:shadow-[-8px_8px_0px_#000000] active:shadow-[-3px_3px_0px_#000000] disabled:bg-gray-400 disabled:shadow-none transition-all duration-200 text-base uppercase tracking-wide"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="animate-spin" size={20} />
                  LOGGING IN...
                </span>
              ) : (
                "LOGIN"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="bg-gray-100 h-px mx-8"></div>

          {/* Demo Credentials */}
          <div className="px-8 py-8 space-y-3">
            <p className="text-center text-xs font-bold text-gray-700 uppercase tracking-wide">
              Demo Credentials
            </p>
            <div className="bg-gray-50 border-2 border-gray-300 p-5 space-y-3">
              <div className="space-y-1">
                <p className="text-xs font-bold text-gray-700 uppercase">
                  Email:
                </p>
                <p className="text-sm text-gray-600 font-medium">
                  admin@blog.com
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-gray-700 uppercase">
                  Password:
                </p>
                <p className="text-sm text-gray-600 font-medium">admin123</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-xs font-semibold uppercase tracking-widest mt-8">
          Protected Admin Access
        </p>
      </div>
    </div>
  );
}
