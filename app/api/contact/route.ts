import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend('re_RD1ac6fL_6mddcys5hXQE1KBBfFna7E4D');

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    await resend.emails.send({
      from: "onboarding@resend.dev", // change later
      to: "ethanlava22@gmail.com",          // <-- PUT YOUR EMAIL HERE
      subject: "New Photography Inquiry",
      html: `
        <h2>New Contact Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}