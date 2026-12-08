import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validators";

const requests = new Map<string, { count: number; expiresAt: number }>();

function clientId(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local"
  );
}

function sanitize(value: string) {
  return value.replace(
    /[<>&"'`]/g,
    (character) =>
      ({
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        '"': "&quot;",
        "'": "&#39;",
        "`": "&#96;",
      })[character] ?? character,
  );
}

export async function POST(request: NextRequest) {
  const ip = clientId(request);
  const now = Date.now();
  const existing = requests.get(ip);

  if (existing && existing.expiresAt > now) {
    if (existing.count >= 5) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }
    existing.count += 1;
  } else {
    requests.set(ip, { count: 1, expiresAt: now + 10 * 60 * 1000 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  }

  const name = sanitize(parsed.data.name);
  const email = sanitize(parsed.data.email);
  const message = sanitize(parsed.data.message);

  if (!process.env.RESEND_API_KEY) {
    console.error("Contact email is not configured: RESEND_API_KEY is missing");
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured. Check the server environment.",
      },
      { status: 503 },
    );
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from:
        process.env.RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL || "abhishek.dambe.work@gmail.com"],
      replyTo: parsed.data.email,
      subject: `Portfolio inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    if (error) {
      console.error("Contact email failed", error);
      return NextResponse.json(
        { error: "Unable to send message" },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Contact email failed", error);
    return NextResponse.json(
      { error: "Unable to send message" },
      { status: 502 },
    );
  }

  return NextResponse.json({ success: true });
}
