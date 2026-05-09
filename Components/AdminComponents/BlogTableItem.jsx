import { assets } from "../../Assests/assets";
import Image from "next/image";
import React from "react";

const BlogTableItem = ({ author_Img, title, date, blogId, onDelete }) => {
  // Validate if author_Img is a valid string path starting with /
  const isValidImagePath =
    author_Img &&
    typeof author_Img === "string" &&
    author_Img.trim().startsWith("/");
  const imageSource = isValidImagePath ? author_Img : assets.profile_icon;

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this blog?")) {
      return;
    }

    try {
      const res = await fetch(`/api/blog?id=${blogId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        alert("Blog deleted successfully");
        if (onDelete) {
          onDelete(blogId);
        }
      } else {
        alert("Failed to delete blog");
      }
    } catch (error) {
      console.error("Error deleting blog:", error);
      alert("Error deleting blog");
    }
  };

  return (
    <tr className="bg-white border-b">
      <th
        scope="row"
        className="items-center gap-3 hidden sm:flex px-6 py-4 font-medium text-gray-900 whitespace-nowrap"
      >
        <Image src={imageSource} alt="Author" width={40} height={40} />
      </th>
      <td className="px-6 py-4">{title ? title : "No Title"}</td>
      <td className="px-6 py-4">{date ? date : "No Date"}</td>
      <td className="px-6 py-4">
        <button
          onClick={handleDelete}
          className="text-red-600 hover:text-red-800 hover:underline cursor-pointer font-semibold"
        >
          Delete
        </button>
      </td>
    </tr>
  );
};

export default BlogTableItem;
