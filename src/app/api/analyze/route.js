import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/db";
import Analysis from "@/models/Analysis";

// Temporary product matcher (matches FYP report logic)
function getRecommendations(concerns) {
  const recs = [];
  const types = concerns.map((c) => c.type.toLowerCase());

  if (types.includes("acne")) {
    recs.push({
      name: "Salicylic Acid 2% Cleanser",
      category: "Cleanser",
      ingredients: "Salicylic Acid, Niacinamide",
      reason: "Helps unclog pores and reduce active acne breakouts.",
    });
  }
  if (types.includes("blackheads") || types.includes("whiteheads")) {
    recs.push({
      name: "BHA Exfoliating Toner",
      category: "Toner",
      ingredients: "Salicylic Acid (BHA), Green Tea",
      reason: "Targets blackheads and whiteheads by clearing excess sebum.",
    });
  }
  if (types.includes("redness")) {
    recs.push({
      name: "Centella Soothing Gel",
      category: "Moisturizer",
      ingredients: "Centella Asiatica, Panthenol",
      reason: "Calms visible redness and strengthens the skin barrier.",
    });
  }
  if (types.includes("dark spots")) {
    recs.push({
      name: "Vitamin C Brightening Serum",
      category: "Serum",
      ingredients: "Vitamin C, Alpha Arbutin",
      reason: "Helps fade dark spots and even out skin tone.",
    });
  }

  return recs;
}

export async function POST(req) {
  try {
    const token = req.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { imageUrl, dayLabel } = await req.json();

    if (!imageUrl) {
      return NextResponse.json(
        { error: "Please upload a valid facial image." },
        { status: 400 }
      );
    }

    // Simulated YOLO detection output (replace with Python YOLO fetch later)
    const detectedConcerns = [
      { type: "Acne", confidence: 89.4 },
      { type: "Blackheads", confidence: 76.2 },
      { type: "Redness", confidence: 68.5 },
    ];

    const recommendations = getRecommendations(detectedConcerns);
    const summary = `Detected ${detectedConcerns.length} visible skin concerns: ${detectedConcerns
      .map((c) => c.type)
      .join(", ")}.`;

    await connectDB();

    const newAnalysis = await Analysis.create({
      userId: decoded.userId,
      imageUrl,
      concerns: detectedConcerns,
      summary,
      dayLabel: dayLabel || "General",
      recommendations,
    });

    return NextResponse.json(
      { message: "Analysis completed.", analysis: newAnalysis },
      { status: 201 }
    );
  } catch (error) {
    console.error("Analyze Error:", error);
    return NextResponse.json(
      { error: "Failed to analyze image." },
      { status: 500 }
    );
  }
}