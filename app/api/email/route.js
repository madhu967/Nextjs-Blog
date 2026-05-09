import connectDB from "../../../lib/config/db";
import EmailModel from "../../../lib/models/EmailModel";

const LoadDB = async () => {
  await connectDB();
};

LoadDB();

export async function GET(request) {
  try {
    const emails = await EmailModel.find({}).sort({ createdAt: -1 });
    return new Response(JSON.stringify({ emails }), { status: 200 });
  } catch (error) {
    console.error("Error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}

export async function POST(request) {
  try {
    const formData = await request.formData();
    const emailData = {
      email: `${formData.get("email")}`,
    };
    await EmailModel.create(emailData);
    return new Response(
      JSON.stringify({ success: true, message: "Email saved successfully" }),
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}

export async function DELETE(request) {
  try {
    const emailId = request.nextUrl.searchParams.get("id");

    if (!emailId) {
      return new Response(JSON.stringify({ error: "Email ID is required" }), {
        status: 400,
      });
    }

    const result = await EmailModel.findByIdAndDelete(emailId);

    if (!result) {
      return new Response(JSON.stringify({ error: "Email not found" }), {
        status: 404,
      });
    }

    return new Response(
      JSON.stringify({ success: true, message: "Email deleted successfully" }),
      { status: 200 },
    );
  } catch (error) {
    console.error("Error deleting email:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}
