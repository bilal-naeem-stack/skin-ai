import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/db";
import User from "@/models/User";
import Analysis from "@/models/Analysis";

export async function GET(req) {
  try {
    const token = req.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    await connectDB();

    const currentUser = await User.findById(decoded.userId).select("role");
    if (!currentUser || currentUser.role !== "admin") {
      return NextResponse.json(
        { error: "Access denied. Admins only." },
        { status: 403 }
      );
    }

    const users = await User.find().select("-password").sort({ createdAt: -1 });
    const analyses = await Analysis.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 })
      .limit(20);

    return NextResponse.json(
      {
        stats: {
          totalUsers: users.length,
          totalScans: await Analysis.countDocuments(),
        },
        users,
        analyses,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Admin Overview Error:", error);
    return NextResponse.json(
      { error: "Failed to load admin overview." },
      { status: 500 }
    );
  }
}