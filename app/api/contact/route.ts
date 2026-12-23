import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

// Validation schema
const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name is too long"),
  email: z.string().email("Invalid email address"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message is too long"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      return NextResponse.json(
        { error: "Validation failed", details: errors },
        { status: 400 },
      );
    }

    const { name, email, message } = result.data;

    // Send email via Resend if API key is configured
    if (process.env.RESEND_API_KEY) {
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);

      const { error } = await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: ["divokorino284@gmail.com"],
        replyTo: email,
        subject: `New Contact from ${name}`,
        // Plain text, so nothing a visitor types is read as HTML
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      });
      // Resend returns errors instead of throwing them
      if (error) throw new Error(error.message);
    } else if (process.env.NODE_ENV === "production") {
      // Never tell a visitor their message was sent when it wasn't
      throw new Error("RESEND_API_KEY is not set");
    } else {
      // Fallback: log to console in development
      console.log("=".repeat(50));
      console.log("📧 New Contact Form Submission");
      console.log("=".repeat(50));
      console.log(`Name: ${name}`);
      console.log(`Email: ${email}`);
      console.log(`Message: ${message}`);
      console.log(`Timestamp: ${new Date().toISOString()}`);
      console.log("=".repeat(50));
      console.warn(
        "⚠️  RESEND_API_KEY not set, so email was not sent. Add it to .env.local to enable email delivery.",
      );
    }

    return NextResponse.json(
      { success: true, message: "Message sent successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.json(
      { error: "Your message wasn't sent. Try again later, or message me on LinkedIn." },
      { status: 500 },
    );
  }
}
