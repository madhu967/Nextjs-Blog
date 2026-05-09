"use client";
import Image from "next/image";
import Sidebar from "../../Components/AdminComponents/Sidebar";
import { assets } from "../../Assests/assets";
import { ToastContainer } from "react-toastify";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Layout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Don't apply authentication check to login page
  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) {
      setLoading(false);
      return;
    }

    // Check if user is authenticated
    const token = localStorage.getItem("adminToken");
    if (token) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
      router.push("/admin/login");
    }
    setLoading(false);
  }, [router, isLoginPage]);

  const handleLogout = () => {
    
      localStorage.removeItem("adminToken");
      router.push("/admin/login");

  };

  if (loading) {
    return <div>Loading...</div>;
  }

  // Show login page without the admin layout
  if (isLoginPage) {
    return children;
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <>
      <div className="flex">
        <ToastContainer theme="dark"></ToastContainer>
        <Sidebar></Sidebar>
        <div className="flex flex-col w-full">
          <div className="flex items-center justify-between w-full py-3 px-12 border-b-4 border-black">
            <h3 className="font-bold text-lg">Admin Panel</h3>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <Image
                  src={assets.profile_icon}
                  width={40}
                  alt="Profile"
                ></Image>
                <span className="text-sm font-medium">Admin</span>
              </div>
              <button
                onClick={handleLogout}
                className="px-6 py-2 bg-black text-white font-bold border-2 border-black shadow-[-5px_5px_0px_#000000] hover:shadow-[-8px_8px_0px_#000000] transition"
              >
                Logout
              </button>
            </div>
          </div>
          {children}
        </div>
      </div>
    </>
  );
}
