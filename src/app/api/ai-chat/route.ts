
import { NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function POST(req: Request) {
  try {
    const { query, context, chapterTitle } = await req.json();

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({ answer: "AI Tutor is currently in demo mode. Add ANTHROPIC_API_KEY to enable live expert answers." });
    }

    const prompt = `
      You are an expert NISM (National Institute of Securities Markets) tutor for the NISMaster platform.
      Your goal is to help a student understand a specific doubt about the chapter: "${chapterTitle}".
      
      Chapter Context:
      ${context}

      Student Question:
      "${query}"

      Instructions:
      1. Provide a concise, professional, and encouraging answer.
      2. If the answer is in the context provided, use it.
      3. If the answer is common NISM knowledge but not in the context, provide it anyway as an expert.
      4. Avoid jargon where possible, or explain it briefly.
      5. Keep the response under 150 words.
    `;

    const message = await anthropic.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 400,
      messages: [{ role: "user", content: prompt }],
    });

    const answer = (message.content[0] as any).text;

    return NextResponse.json({ answer });
  } catch (error) {
    console.error('AI Chat Error:', error);
    return NextResponse.json({ error: 'Failed to get AI answer' }, { status: 500 });
  }
}
