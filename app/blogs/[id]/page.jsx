"use client";

import { assets, blog_data } from "../../../Assests/assets";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Footer from "../../../Components/Footer";
import Link from "next/link";
import axios from "axios";

const page = ({ params }) => {
  const { id } = React.use(params);

  const [data, setData] = useState(null);

  const fetchBlogData = async () => {
    if (!id) return; // Don't fetch if id is undefined
    const response = await axios.get("/api/blog", {
      params: { id },
    });
    setData(response.data.blog);
  };

  useEffect(() => {
    fetchBlogData();
  }, [id]);

  return data ? (
    <>
      <div className="bg-gray-200 px-5 py-5 md:px-12 lg:px-12">
        <div className="flex justify-between items-center">
          <Link href="/">
            <Image
              src={assets.logo}
              width={180}
              alt=""
              loading="eager"
              className="w-[130px] sm:w-auto"
            />
          </Link>
          <button className="flex items-baseline gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-black shadow-[-7px_7px_0px_#000000]">
            Get Started <Image src={assets.arrow} alt="" />
          </button>
        </div>
        <div className="text-center my-24">
          <h1 className="text-2xl sm:text-4xl font-semibold max-w-[700px] mx-auto">
            {data.title}
          </h1>

          {data.author_Img && (
            <Image
              src={data.author_Img}
              width={60}
              height={60}
              alt=""
              loading="eager"
              unoptimized={true}
              className="rounded-full mx-auto mt-6 border border-white"
            />
          )}
          <p className="text-lg max-w-[740px] mt-1 pb-2 mx-auto">
            {data.author}
          </p>
        </div>
      </div>
      <div className="mx-5 max-w-[800px] md:mx-auto mt-[-100px] mb-10">
        {data.image && (
          <Image
            className="border-4 border-white"
            src={data.image}
            width={1280}
            height={720}
            alt=""
            unoptimized={true}
          ></Image>
        )}
        <h1 className="my-8 text-[26px] font-semibold">Introduction</h1>
        <p className="">{data.description}</p>
        <h3 className="my-5 text-[18px] font-semibold">
          Step-1:Self-Reflection and Goal Settings
        </h3>
        <p className="my-3">
          before you can move forward, it's important to take some time for
          self-reflection and set clear goals for yourself.
        </p>
        <p className="my-3">
          before you can move forward, it's important to take some time for
          self-reflection and set clear goals for yourself.
        </p>
        <h3 className="my-5 text-[18px] font-semibold">
          Step-2:Self-Reflection and Goal Settings
        </h3>
        <p className="my-3">
          before you can move forward, it's important to take some time for
          self-reflection and set clear goals for yourself.
        </p>
        <p className="my-3">
          before you can move forward, it's important to take some time for
          self-reflection and set clear goals for yourself.
        </p>
        <h3 className="my-5 text-[18px] font-semibold">
          Step-3:Self-Reflection and Goal Settings
        </h3>
        <p className="my-3">
          before you can move forward, it's important to take some time for
          self-reflection and set clear goals for yourself.
        </p>
        <p className="my-3">
          before you can move forward, it's important to take some time for
          self-reflection and set clear goals for yourself.
        </p>
        <h3 className="my-5 text-[18px] font-semibold">Conclusion</h3>
        <p className="my-3">
          before you can move forward, it's important to take some time for
          self-reflection and set clear goals for yourself.
        </p>
        <p className="my-3">
          before you can move forward, it's important to take some time for
          self-reflection and set clear goals for yourself.
        </p>
        <div className="my-24">
          <p className="text-black font-semibold my-4">
            Share this article on social media
          </p>
          <div className="flex gap-4">
            <Image src={assets.facebook_icon} width={50} alt="Facebook" />
            <Image src={assets.twitter_icon} width={50} alt="Twitter" />
            <Image src={assets.googleplus_icon} width={50} alt="WhatsApp" />
          </div>
        </div>
      </div>
      <Footer></Footer>
    </>
  ) : null;
};

export default page;
