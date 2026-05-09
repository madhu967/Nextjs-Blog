import { NextResponse } from "next/server";

// Predefined admin credentials
const ADMIN_EMAIL = "admin@blog.com";
const ADMIN_PASSWORD = "admin123";
const SECRET_TOKEN = "your-secret-token-key-123";

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    // Validate credentials
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      // Create a simple token (in production, use JWT)
      const token = SECRET_TOKEN;

      return NextResponse.json(
        {
          success: true,
          message: "Login successful",
          token: token,
        },
        { status: 200 },
      );
    } else {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password",
        },
        { status: 401 },
      );
    }
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Login failed",
        error: error.message,
      },
      { status: 500 },
    );
  }
}
