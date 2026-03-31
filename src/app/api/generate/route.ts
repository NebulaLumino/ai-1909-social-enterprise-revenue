import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
  const { enterpriseType, missionAlignment, marketSize, costStructure, revenueStreams, scaleGoal } = await req.json();

  const prompt = `You are a social enterprise strategy and financial modeling expert. Build a comprehensive, sustainable revenue model for the following social enterprise:

Enterprise Type: ${enterpriseType || "N/A"}
Mission Alignment: ${missionAlignment || "N/A"}
Market Size: ${marketSize || "N/A"}
Cost Structure: ${costStructure || "N/A"}
Revenue Streams: ${revenueStreams || "N/A"}
Scale Goal: ${scaleGoal || "N/A"}

Create a detailed revenue model including:
1. Executive Summary
2. Theory of Change (how revenue sustains mission)
3. Revenue Stream Analysis (for each stream: pricing, margins, scalability)
4. Financial Projections (3-year revenue model with assumptions)
5. Mission-Alignment Safeguards (how to prevent mission drift as revenue grows)
6. Cost Structure & Unit Economics
7. Break-Even Analysis
8. Funding & Capital Strategy (blended finance, impact investors, grants, earned revenue)
9. Risk Analysis & Mitigation
10. Key Performance Indicators (financial + social)
11. Scalability Pathway to ${scaleGoal || "national"} scale

Be financially rigorous but mission-grounded. Use real-world social enterprise examples where helpful.`;

  const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 2000, temperature: 0.7 });
  return NextResponse.json({ result: completion.choices[0].message.content });
}
