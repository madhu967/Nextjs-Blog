import connectDB from "../../../lib/config/db";
import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import path from "path";
import { BlogModel } from "../../../lib/models/BlogModel";

const LoadDB = async () => {
  await connectDB();
};

LoadDB();

//api endpoint to get all blogs
export async function GET(request) {
  try {
    const blogId = request.nextUrl.searchParams.get("id");
    if (blogId && blogId !== "undefined") {
      const blog = await BlogModel.findById(blogId);
      return NextResponse.json({ blog });
    } else {
      const blogs = await BlogModel.find({});
      return NextResponse.json({ blogs });
    }
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

//Api endpoint for uploading blog data to database and image to public folder
export async function POST(request) {
  try {
    const formData = await request.formData();
    const timestamp = Date.now();

    const image = formData.get("image");

    if (!image) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    // Upload main image
    const imageByteData = await image.arrayBuffer();
    const buffer = Buffer.from(imageByteData);
    const fileName = `${timestamp}_${image.name}`;
    const filePath = path.join(process.cwd(), "public", fileName);
    await writeFile(filePath, buffer);
    const imgUrl = `/${fileName}`;

    const blogData = {
      title: `${formData.get("title")}`,
      description: `${formData.get("description")}`,
      category: `${formData.get("category")}`,
      author: `${formData.get("author")}`,
      image: imgUrl,
      author_Img: `${formData.get("author_Img")}`,
    };

    await BlogModel.create(blogData);
    console.log("Blog Saved");

    return NextResponse.json({
      success: true,
      message: "Blog created successfully",
    });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// API endpoint for deleting a blog
export async function DELETE(request) {
  try {
    const blogId = request.nextUrl.searchParams.get("id");

    if (!blogId) {
      return NextResponse.json(
        { error: "Blog ID is required" },
        { status: 400 },
      );
    }

    const result = await BlogModel.findByIdAndDelete(blogId);

    if (!result) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting blog:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
