import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const data = await resend.emails.send({
      from: "onboarding@resend.dev", 
      to: "primecarerelocations@gmail.com'",
      subject: "New Moving Inquiry",
      html: `
        <h2>New Contact Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    console.log("RESEND RESPONSE:", data);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("RESEND ERROR:", err);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}
