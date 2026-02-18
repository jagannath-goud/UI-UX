import { NextRequest, NextResponse } from 'next/server';
import { Groq } from 'groq-sdk';
import { createClient } from '@supabase/supabase-js';
import { generatePDF } from '@/lib/pdfGenerator';

// Initialize Groq
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Initialize Supabase
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = (supabaseUrl && supabaseKey && supabaseUrl.startsWith('http')) 
  ? createClient(supabaseUrl, supabaseKey) 
  : null;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ error: 'Groq API Key is missing.' }, { status: 500 });
    }

    const instruction = `
      You are a product manager expert. Analyze the following startup idea and generate a professional PRD structure.
      Return strictly valid JSON. No conversational text or markdown blocks.
      
      The JSON structure MUST be exactly:
      {
        "project_name": "Name",
        "tagline": "Catchy tagline",
        "problem_statement": "Clear problem description",
        "solution": "Solution overview",
        "target_audience": ["Audience 1", "Audience 2"],
        "market_opportunity": "Market analysis",
        "core_features": ["Feature 1", "Feature 2"],
        "user_flow": ["Step 1", "Step 2"],
        "monetization_model": "Revenue model",
        "tech_stack_suggestion": ["Frontend", "Backend", "Database"],
        "timeline_estimate": "Estimated time to MVP",
        "risks": ["Risk 1", "Risk 2"],
        "future_scope": "Future plans"
      }
      
      User Idea: "${prompt}"
    `;

    // 1. Call Groq
    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: instruction }],
      model: 'llama-3.3-70b-versatile',
      response_format: { type: 'json_object' },
    });

    const text = chatCompletion.choices[0]?.message?.content;
    if (!text) throw new Error("No response from Groq");

    const prdData = JSON.parse(text);

    // 2. Generate PDF
    const pdfBase64 = await generatePDF(prdData);

    if (supabase) {
      try {
        await supabase.from('generations').insert([{ prompt, result: prdData, created_at: new Date().toISOString() }]);
      } catch (dbError) {}
    }

    return NextResponse.json({ data: prdData, pdfBase64 });

  } catch (error: any) {
    console.error('CRITICAL ERROR:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
