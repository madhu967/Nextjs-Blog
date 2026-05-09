"use client";
import { assets } from "../../../Assests/assets";
import Image from "next/image";
import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

const page = () => {
  const [image, setImage] = useState(false);
  const [data, setData] = useState({
    title: "",
    description: "",
    category: "Startup",
    author: "Madhu Venkat",
    author_Img: "/author_img.png",
  });

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData((data) => ({ ...data, [name]: value }));
    console.log(data);
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("category", data.category);
    formData.append("author", data.author);
    formData.append("author_Img", data.author_Img);
    formData.append("image", image);
    const response = await axios.post("/api/blog", formData);
    console.log(response);
    if (response.data.success) {
      toast.success(response.data.message);
      setData({
        title: "",
        description: "",
        category: "Startup",
        author: "Madhu Venkat",
        author_Img: "../../../public/author_img.png",
      });
      setImage(false);
    } else {
      toast.error(response.data.error);
    }
  };

  return (
    <>
      <form onSubmit={onSubmitHandler} className="pt-5 px-5 sm:pt-12 sm:pl-16">
        <p className="text-xl">Upload thumbnail</p>
        <label htmlFor="image">
          <Image
            className="mt-4"
            src={!image ? assets.upload_area : URL.createObjectURL(image)}
            width={140}
            height={70}
            alt="Upload Area"
          ></Image>
        </label>
        <input
          onChange={(e) => setImage(e.target.files[0])}
          type="file"
          id="image"
          hidden
          required
        />
        <p className="text-xl mt-4">Blog Title</p>
        <input
          onChange={onChangeHandler}
          name="title"
          value={data.title}
          className="w-full sm:w-[500px] mt-4 px-4 py-3 border "
          type="text"
          placeholder="Type here"
          required
        />
        <p className="text-xl mt-4">Blog Description</p>
        <textarea
          onChange={onChangeHandler}
          name="description"
          value={data.description}
          className="w-full sm:w-[500px] mt-4 px-4 py-3 border "
          placeholder="Write content here"
          rows={6}
          required
        ></textarea>
        <p className="text-xl mt-4">Blog Category</p>
        <select
          onChange={onChangeHandler}
          name="category"
          value={data.category}
          className="w-40 text-gray-700 mt-4 px-4 py-3 border "
          required
        >
          <option value="Technology">Technology</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Startup">Startup</option>
        </select>
        <br></br>

        <button type="submit" className="mt-8 w-40 h-12 bg-black text-white">
          Add Product
        </button>
      </form>
    </>
  );
};

export default page;
