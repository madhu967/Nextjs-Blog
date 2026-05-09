"use client";
import React, { useEffect, useState } from "react";

const page = () => {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEmails = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/email");
        const data = await res.json();
        setEmails(data.emails || []);
        setError(null);
      } catch (err) {
        setError("Failed to fetch emails");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchEmails();
  }, []);

  const handleDelete = async (emailId, emailAddress) => {
    if (!window.confirm(`Are you sure you want to delete ${emailAddress}?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/email?id=${emailId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setEmails(emails.filter((item) => item._id !== emailId));
        alert("Email deleted successfully");
      } else {
        alert("Failed to delete email");
      }
    } catch (error) {
      console.error("Error deleting email:", error);
      alert("Error deleting email");
    }
  };

  return (
    <div className="flex-1 pt-5 px-5 sm:pt-12 sm:pl-16">
      <h1>Subscriptions</h1>
      <div className="relative h-[80vh] max-w-[850px] overflow-x-auto mt-4 border border-gray-400 scrollbar-hide">
        {loading && <p className="p-5">Loading subscriptions...</p>}
        {error && <p className="p-5 text-red-500">{error}</p>}
        {!loading && emails.length === 0 && (
          <p className="p-5">No subscriptions found</p>
        )}
        {!loading && emails.length > 0 && (
          <table className="w-full text-sm text-gray-500">
            <thead className="text-sm text-gray-700 text-left uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3">
                  Email
                </th>
                <th scope="col" className="px-6 py-3">
                  Date Subscribed
                </th>
                <th scope="col" className="px-6 py-3">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {emails.map((item) => (
                <tr key={item._id} className="bg-white border-b">
                  <td className="px-6 py-4">{item.email}</td>
                  <td className="px-6 py-4">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleDelete(item._id, item.email)}
                      className="text-red-600 hover:text-red-800 hover:underline cursor-pointer font-semibold"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default page;
