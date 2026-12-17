import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

function generateSkincareReply(message) {
  const text = message.toLowerCase();

  if (text.includes("acne") || text.includes("pimple")) {
    return "For acne-prone skin, use a gentle Salicylic Acid (2%) cleanser once or twice daily, avoid touching or popping breakouts, and apply a lightweight non-comedogenic moisturizer. Don't forget SPF 50 during the day!";
  }
  if (text.includes("blackhead") || text.includes("whitehead") || text.includes("pore")) {
    return "Blackheads and whiteheads respond well to BHA (Salicylic Acid) exfoliating toners 2–3 times a week. Avoid harsh physical scrubs as they can irritate your skin barrier.";
  }
  if (text.includes("redness") || text.includes("sensitive") || text.includes("irritat")) {
    return "To calm redness, look for soothing ingredients like Centella Asiatica (Cica), Panthenol, or Niacinamide. Pause strong acids/exfoliants for a few days and stick to lukewarm water.";
  }
  if (text.includes("dark spot") || text.includes("mark") || text.includes("hyperpigment")) {
    return "For dark spots, Vitamin C serum in the morning paired with broad-spectrum SPF 50 is very effective. Alpha Arbutin or Niacinamide at night can also help even out skin tone over time.";
  }
  if (text.includes("routine") || text.includes("morning") || text.includes("night")) {
    return "A simple effective routine:\n• Morning: Gentle Cleanser → Moisturizer → SPF 50 Sunscreen.\n• Night: Cleanser → Targeted Serum/Treatment (e.g., Salicylic Acid or Niacinamide) → Moisturizer.";
  }
  if (text.includes("hello") || text.includes("hi") || text.includes("salam")) {
    return "Hello! I'm your SkinAI Assistant. Ask me anything about acne, blackheads, whiteheads, redness, dark spots, or building a daily skincare routine.";
  }

  return "That's a great question! For best results, keep your routine gentle: cleanse twice daily, moisturize, and wear sunscreen every morning. You can also ask me specifically about acne, blackheads, redness, dark spots, or morning/night routines.";
}

export async function POST(req) {
  try {
    const token = req.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
    }

    jwt.verify(token, process.env.JWT_SECRET);

    const { message } = await req.json();
    if (!message || !message.trim()) {
      return NextResponse.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    const reply = generateSkincareReply(message);

    return NextResponse.json({ reply }, { status: 200 });
  } catch (error) {
    console.error("Chat Error:", error);
    return NextResponse.json(
      { error: "Failed to generate response." },
      { status: 500 }
    );
  }
}