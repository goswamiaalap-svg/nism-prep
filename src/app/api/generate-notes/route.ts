import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import prisma from "@/lib/prisma";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { chapterId, courseTitle, chapterTitle, summaryOnly = false } = await req.json();

    if (!chapterId || !courseTitle || !chapterTitle) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({ error: "Anthropic API key not configured" }, { status: 500 });
    }

    let prompt = "";
    if (summaryOnly) {
      prompt = `You are an expert financial educator specializing in Indian capital markets and NISM certifications.
    
Create a short, high-impact summary of the following chapter:
Course: ${courseTitle}
Chapter: ${chapterTitle}

REQUIREMENTS:
1. Provide the output in clean HTML format.
2. Focus ONLY on the most critical concepts, formulas, and facts that are highly likely to appear in the exam.
3. Structure: 
   - A brief 2-3 sentence overview.
   - 5-8 Bullet points of "Must-Know" facts.
   - A "Formula Cheat Sheet" section (if applicable).
   - 3-5 "Exam Trap" warnings.
4. Keep the total length under 400 words.
5. Return ONLY the HTML content. No markdown wrappers or preamble.`;
    } else {
      prompt = `You are an expert financial educator specializing in Indian capital markets and NISM certifications.
    
Create comprehensive, structured study notes for the following chapter:
Course: ${courseTitle}
Chapter: ${chapterTitle}

REQUIREMENTS:
1. Provide the output in clean HTML format suitable for rendering directly.
2. Use standard tags <div class="chapter-notes">, <h2>, <h3>, <ul>, <li>, <strong>, etc.
3. Include sections for "Key Concepts", "Important Facts & Figures" in a <div class="highlight-box">, and "Exam Tips" in a <ul class="exam-tips">.
4. Add a "Quick Revision Summary" as an <ol> at the end.
5. The notes should be highly professional, accurate, and tailored for NISM certification preparation.
6. Return ONLY the HTML content. No markdown wrappers or preamble.`;
    }

    const message = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: summaryOnly ? 1000 : 3000,
      temperature: 0.1,
      messages: [
        { role: "user", content: prompt }
      ],
    });

    const content = message.content[0];
    const generatedNotes = content.type === 'text' ? content.text : '';

    // Only save to DB if it's the full notes (not a one-off summary)
    if (!summaryOnly) {
      await prisma.chapter.update({
        where: { id: chapterId },
        data: {
          notes: generatedNotes,
          notesGeneratedAt: new Date(),
        },
      });
    }

    return NextResponse.json({ notes: generatedNotes });
  } catch (error) {
    console.error("AI Generation Error:", error);
    return NextResponse.json(
      { error: "Failed to generate notes. Please try again later." },
      { status: 500 }
    );
  }
}
