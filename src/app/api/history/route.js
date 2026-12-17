import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/db";
import Analysis from "@/models/Analysis";

export async function GET(req) {
  try {
    const token = req.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    await connectDB();

    const analyses = await Analysis.find({ userId: decoded.userId }).sort({
      createdAt: -1,
    });

    return NextResponse.json({ analyses }, { status: 200 });
  } catch (error) {
    console.error("History Fetch Error:", error);
    return NextResponse.json(
      { error: "Failed to load scan history." },
      { status: 500 }
    );
  }
}

export async function DELETE(req) {
  try {
    const token = req.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Analysis ID required." }, { status: 400 });
    }

    await connectDB();

    const deleted = await Analysis.findOneAndDelete({
      _id: id,
      userId: decoded.userId,
    });

    if (!deleted) {
      return NextResponse.json({ error: "Record not found." }, { status: 404 });
    }

    return NextResponse.json({ message: "Scan deleted." }, { status: 200 });
  } catch (error) {
    console.error("History Delete Error:", error);
    return NextResponse.json(
      { error: "Failed to delete scan." },
      { status: 500 }
    );
  }
}