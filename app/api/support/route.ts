import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, support_type, message } = body;

    // Basic validation
    if (!name || !email || !support_type || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Insert into Neon DB
    await sql`
      INSERT INTO support_requests (name, email, phone, support_type, message)
      VALUES (${name}, ${email}, ${phone || null}, ${support_type}, ${message})
    `;

    // Smart Auto-Response generation (Option B)
    const summary = `Thank you ${name}! Your request for "${support_type}" support has been received. Our team will review your message: "${message.substring(0, 50)}${message.length > 50 ? '...' : ''}" and contact you at ${email} shortly.`;

    return NextResponse.json(
      { 
        success: true, 
        message: 'Support request submitted successfully.',
        autoResponse: summary
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Error submitting support request:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
