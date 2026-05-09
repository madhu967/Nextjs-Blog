"use client";
import { assets } from "../../../Assests/assets";
import BlogTableItem from "../../../Components/AdminComponents/BlogTableItem";
import React, { useEffect, useState } from "react";

const page = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/blog");
        const data = await res.json();
        setBlogs(data.blogs || []);
        setError(null);
      } catch (err) {
        setError("Failed to fetch blogs");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const handleBlogDeleted = (blogId) => {
    setBlogs(blogs.filter((blog) => blog._id !== blogId));
  };

  return (
    <div className="flex-1 pt-5 px-5 sm:pt-12 sm:pl-16">
      <h1>All Blogs</h1>
      <div className="relative h-[80vh] max-w-[850px] overflow-x-auto mt-4 border border-gray-400 scrollbar-hide">
        {loading && <p className="p-5">Loading blogs...</p>}
        {error && <p className="p-5 text-red-500">{error}</p>}
        {!loading && blogs.length === 0 && (
          <p className="p-5">No blogs found</p>
        )}
        {!loading && blogs.length > 0 && (
          <table className="w-full text-sm text-gray-500">
            <thead className="text-sm text-gray-700 text-left uppercase bg-gray-50">
              <tr>
                <th scope="col" className="hidden sm:block px-6 py-3">
                  Author Name
                </th>
                <th scope="col" className=" px-6 py-3">
                  Blog Title
                </th>
                <th scope="col" className=" px-6 py-3">
                  Date
                </th>
                <th scope="col" className=" px-6 py-3">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {blogs.map((blog) => (
                <BlogTableItem
                  key={blog._id}
                  blogId={blog._id}
                  author_Img={blog.author_Img}
                  title={blog.title}
                  date={new Date(blog.createdAt).toLocaleDateString()}
                  onDelete={handleBlogDeleted}
                />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default page;
